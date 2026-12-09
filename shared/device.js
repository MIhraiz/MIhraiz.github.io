// Phones (touch-first, shortest screen side under 600 CSS px) get the 2D portfolio;
// the 3D house needs a desktop or tablet GPU.
export const isPhone=()=>matchMedia('(pointer: coarse)').matches&&Math.min(screen.width,screen.height)<600;
