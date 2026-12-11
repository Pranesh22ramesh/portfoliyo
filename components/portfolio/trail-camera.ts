const unit = (value: number) => Math.min(1, Math.max(0, value));

function pan(element: HTMLElement, distance: number) {
  element.style.transform = `translate3d(${distance}px, 0, 0)`;
}

export function createTrailCamera(stage: HTMLElement, stops: HTMLElement[]) {
  const stopPositions = new Map(stops.map((stop, index) => [stop.id, index]));
  const districts = Array.from(stage.querySelectorAll<HTMLElement>('[data-world-district]'))
    .map(element => ({ element, at: stopPositions.get(element.dataset.worldDistrict ?? '') ?? -1 }))
    .filter(district => district.at >= 0);
  const waypoints = Array.from(stage.querySelectorAll<HTMLElement>('[data-world-waypoint]'))
    .map(element => ({
      element,
      at: stopPositions.get(element.dataset.worldWaypoint ?? '') ?? -1,
      finish: element.dataset.worldWaypoint === 'contact',
    }))
    .filter(waypoint => waypoint.at >= 0);
  const tokens = Array.from(stage.querySelectorAll<HTMLElement>('[data-trail-token]'))
    .map(element => ({
      element,
      at: (stopPositions.get(element.dataset.trailToken ?? '') ?? -1) + .32,
      collected: false,
    }))
    .filter(token => token.at >= 0);
  const tokenCount = stage.querySelector('[data-trail-token-count]');
  const announcement = stage.querySelector('[data-trail-announcement]');
  const roadside = stage.querySelector<HTMLElement>('[data-world-roadside]');
  const atmosphere = stage.querySelector<HTMLElement>('[data-world-atmosphere]');
  const barriers = Array.from(stage.querySelectorAll<HTMLElement>('[data-trial-barrier]'))
    .map(element => ({ element, at: Number(element.dataset.trialBarrier) }));
  const roadBlock = roadside?.firstElementChild;
  const ground = stage.querySelector<HTMLElement>('.trail-tiles');
  const runner = stage.querySelector<HTMLElement>('.trail-runner');
  const sprite = runner?.querySelector<HTMLElement>('.trail-pixel-clip');
  const last = stops.length - 1;

  let width = 0;
  let runnerTravel = 0;
  let runnerStart = 0;
  let runnerWidth = 0;
  let finishOffset = 0;
  let blockWidth = 1;
  let previousPosition = -1;
  let previousLift = 0;
  let reading = -1;
  let districtIndex = -1;
  let collected = 0;

  function updateTokenCount() {
    if (tokenCount) tokenCount.textContent = `${collected}/${tokens.length}`;
  }

  function resetTokens() {
    collected = 0;
    for (const token of tokens) {
      token.collected = false;
      token.element.removeAttribute('data-token-collected');
      token.element.removeAttribute('data-token-visible');
    }
    for (const { element } of barriers) element.removeAttribute('data-barrier-visible');
    if (announcement) announcement.textContent = '';
    updateTokenCount();
    previousPosition = -1;
  }

  function drawLift(lift: number) {
    if (lift === previousLift) return;
    if (lift > 0) sprite?.style.setProperty('translate', `0 ${-lift}px`);
    else sprite?.style.removeProperty('translate');
    if ((lift > 0) !== (previousLift > 0)) runner?.toggleAttribute('data-jumping', lift > 0);
    previousLift = lift;
  }

  function drawTokens(position: number, stopDistance: number, lift: number, moved: boolean) {
    const runnerCenter = runnerStart + runnerTravel * position / last;
    for (const token of tokens) {
      if (token.collected) continue;
      const x = runnerStart + runnerTravel * token.at / last + (token.at - position) * stopDistance;
      const visible = x > -20 && x < width + 20;
      if (moved) {
        token.element.toggleAttribute('data-token-visible', visible);
        if (visible) pan(token.element, x);
      }
      if (visible && lift >= 14 && Math.abs(x - runnerCenter) <= runnerWidth * .44 + 8) {
        token.collected = true;
        token.element.setAttribute('data-token-collected', '');
        collected++;
        updateTokenCount();
        if (announcement) announcement.textContent = `${collected} of ${tokens.length} trail tokens collected.`;
      }
    }
  }

  function hideStop(index: number) {
    const stop = stops[index];
    if (!stop) return;
    stop.removeAttribute('data-stop-reading');
    stop.style.removeProperty('transform');
    stop.style.removeProperty('opacity');
  }

  function drawStop(position: number) {
    const index = Math.round(position);
    const offset = index - position;
    const readingRange = .45;
    if (Math.abs(offset) > readingRange) {
      hideStop(reading);
      reading = -1;
      return;
    }
    const stop = stops[index];
    if (index !== reading) {
      hideStop(reading);
      reading = index;
      stop.setAttribute('data-stop-reading', '');
    }
    pan(stop, Math.min(width * .11, 96) * offset);
    const exposure = unit((readingRange - Math.abs(offset)) / .15);
    stop.style.opacity = String(exposure * exposure * (3 - 2 * exposure));
  }

  function drawDistricts(position: number) {
    const base = districts.findLastIndex(district => position >= district.at);
    if (base < 0) return;
    if (base !== districtIndex) {
      districts.forEach(({ element }, index) => {
        element.toggleAttribute('data-district-visible', index === base || index === base + 1);
        element.toggleAttribute('data-district-entering', index === base + 1);
      });
      districtIndex = base;
    }

    for (let index = base; index <= Math.min(base + 1, districts.length - 1); index++) {
      const district = districts[index];
      const span = (districts[index + 1]?.at ?? district.at + 1) - district.at;
      const drift = unit((position - district.at + .72) / (span + .9));
      const edge = index === base ? 0 : (1 - unit((position - district.at + .82) / .82)) * 1.22;
      pan(district.element, (edge + (.5 - drift) * .22) * width);
    }
  }

  return {
    get tokensCollected() { return collected; },
    jumpLift(jump: number) { return Math.min(62, runnerWidth * .82) * jump; },
    measure(viewportWidth: number) {
      width = viewportWidth;
      runnerTravel = width * .63;
      runnerStart = runner?.offsetLeft ?? 0;
      runnerWidth = runner?.offsetWidth ?? 0;
      finishOffset = runnerStart + runnerTravel + runnerWidth * .6;
      blockWidth = roadBlock?.getBoundingClientRect().width || 1;
      previousPosition = -1;
    },
    draw(position: number, jump: number) {
      const moved = position !== previousPosition;
      const lift = Math.min(62, runnerWidth * .82) * jump;
      const stopDistance = width * .84;
      drawLift(lift);
      if (moved || lift > 0) drawTokens(position, stopDistance, lift, moved);
      if (!moved) return;
      previousPosition = position;
      drawDistricts(position);
      drawStop(position);

      const distance = position * stopDistance;
      if (ground) pan(ground, -(distance % 48));
      if (roadside) pan(roadside, -(distance * .89 % blockWidth));
      if (atmosphere) pan(atmosphere, -(distance * .055 % 96));
      if (runner) pan(runner, runnerTravel * unit(position / last));

      if (stage.dataset.trialState) {
        for (const { element, at } of barriers) {
          const x = runnerStart + runnerTravel * at / last + (at - position) * stopDistance;
          const visible = x > -20 && x < width + 20;
          element.toggleAttribute('data-barrier-visible', visible);
          if (visible) pan(element, x);
        }
      }

      for (const { element, at, finish } of waypoints) {
        const x = (finish ? finishOffset : width * .61) + at * stopDistance - distance;
        const visible = x > -60 && x < width + 20;
        element.toggleAttribute('data-waypoint-visible', visible);
        element.toggleAttribute('data-waypoint-near', visible && Math.abs(at - position) < .16);
        if (visible) pan(element, x);
      }
    },
    resetTokens,
    announceFinish() {
      if (announcement) announcement.textContent = `Finish reached. ${collected} of ${tokens.length} trail tokens collected.`;
    },
    reset() {
      hideStop(reading);
      drawLift(0);
      resetTokens();
      reading = -1;
      districtIndex = -1;
      districts.forEach(({ element }) => {
        element.removeAttribute('data-district-visible');
        element.removeAttribute('data-district-entering');
      });
      waypoints.forEach(({ element }) => element.removeAttribute('data-waypoint-visible'));
    },
  };
}
