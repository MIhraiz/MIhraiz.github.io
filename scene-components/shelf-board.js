/** One solid board: top and plaque mounts are derived from the same dimensions. */
export function createShelfBoard(context,{
 position=[0,0,0],parent=context.root,width=1,depth=.4,thickness=.14,
 material=context.materials.rail||context.materials.oak,
}){
 if([width,depth,thickness].some(n=>!Number.isFinite(n)||n<=0))throw new Error('Shelf boards require positive dimensions.');
 const {group,box}=context.geometry,root=group('solid-shelf-board',position,parent);
 const board=box([width,thickness,depth],material,[0,0,0],root,Math.min(.005,thickness*.05));board.name='shelf-board';
 const surface={topY:position[1]+thickness/2,centerY:position[1],frontZ:position[2]+depth/2,backZ:position[2]-depth/2,width,depth,thickness};
 root.userData.mounts=surface;context.register(root,'shelf-board');return {root,surface};
}
