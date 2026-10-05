/** The asset is supplied by the caller; this component knows no room or URL. */
export function createChair(context,{assetUrl,height=1.12,position=[0,0,0],yaw=0,parent=context.root,name='upholstered-wooden-chair'}){
 const root=context.modelAsset({url:assetUrl,height,position,rotation:[0,yaw,0],parent,name});root.userData.component='chair';return root;
}
