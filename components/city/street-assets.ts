import * as T from 'three';
import { GLTFLoader, type GLTF } from 'three/addons/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { clone } from 'three/addons/utils/SkeletonUtils.js';

const root='/world/street/';

async function assetBytes(name:string,signal:AbortSignal){
  const response=await fetch(root+name,{signal});
  if(!response.ok)throw new Error(`${name} returned HTTP ${response.status}`);
  return response;
}

export async function streetModel(name:string,signal:AbortSignal){
  const response=await assetBytes(name+'.glb',signal);
  return new GLTFLoader().parseAsync(await response.arrayBuffer(),root);
}

export function fitStreetModel(source:T.Object3D,height:number){
  const copy=clone(source);
  // Skinned meshes update their inverse bind transform in updateMatrixWorld.
  copy.updateMatrixWorld(true);
  const bounds=new T.Box3().setFromObject(copy,true);
  const size=bounds.getSize(new T.Vector3());
  if(size.y<.001)throw new Error('Cannot place a model with zero height');
  const center=bounds.getCenter(new T.Vector3());
  const fit=height/size.y;
  const group=new T.Group();
  copy.position.sub(new T.Vector3(center.x,bounds.min.y,center.z));
  group.scale.setScalar(fit);
  group.add(copy);
  return group;
}

export type StreetMotion='idle'|'walk'|'run'|'wave'|'sitting';
export function streetActor(source:GLTF,height:number,color?:string){
  const model=fitStreetModel(source.scene,height);
  if(color)model.traverse(node=>{
    if(node instanceof T.Mesh&&!Array.isArray(node.material)&&/shirt|purple|red/i.test(node.material.name)){
      node.material=node.material.clone();
      node.material.color.set(color);
    }
  });
  const mixer=new T.AnimationMixer(model);
  const clips=new Map(source.animations.map(clip=>[clip.name.split('|').at(-1)!.toLowerCase().replace(/^man_/,''),clip]));
  let current:T.AnimationAction|undefined;
  return {model, tick(dt:number,motion:StreetMotion){
    const clip=clips.get(motion)??clips.get('idle');
    if(clip){
      const action=mixer.clipAction(clip);
      if(action!==current){current?.fadeOut(.18);action.reset().fadeIn(.18).play();current=action;}
    }
    mixer.update(Math.min(.1,dt));
  }};
}

async function streetTexture(name:string,signal:AbortSignal){
  const response=await assetBytes(name,signal);
  const bitmap=await createImageBitmap(await response.blob(),{imageOrientation:'flipY'});
  const texture=new T.CanvasTexture(bitmap);
  texture.addEventListener('dispose',()=>bitmap.close());
  texture.wrapS=texture.wrapT=T.RepeatWrapping;
  texture.anisotropy=4;
  return texture;
}

export async function pavedStreet(signal:AbortSignal){
  const [map,normalMap,roughnessMap]=await Promise.all([
    streetTexture('asphalt-diffuse.jpg',signal),streetTexture('asphalt-nor_gl.jpg',signal),streetTexture('asphalt-rough_ao.jpg',signal),
  ]);
  map.colorSpace=T.SRGBColorSpace;
  for(const texture of [map,normalMap,roughnessMap])texture.repeat.set(11.8/3,49/3);
  const road=new T.Mesh(new T.PlaneGeometry(11.8,49),new T.MeshStandardMaterial({
    color:'#afb9bc',map,normalMap,roughnessMap,normalScale:new T.Vector2(.5,.5),roughness:.86,envMapIntensity:.08,
  }));
  road.position.set(15,.117,33.5);
  road.rotation.x=-Math.PI/2;
  return road;
}

export async function streetDaylight(signal:AbortSignal){
  const response=await assetBytes('daylight.hdr',signal);
  const url=URL.createObjectURL(await response.blob());
  try{
    const texture=await new RGBELoader().loadAsync(url);
    texture.mapping=T.EquirectangularReflectionMapping;
    return texture;
  }finally{URL.revokeObjectURL(url);}
}
