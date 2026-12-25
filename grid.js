export let N=16,D=16
export const sizeOK=n=>Number.isSafeInteger(n)&&n>=16
export function setSize(w,d){
 if(!sizeOK(w)||!sizeOK(d)||w*d>0xffffffff)throw Error('Mỗi cạnh từ 16 ô và tổng số ô phải vừa một mảng JavaScript')
 N=w;D=d
}
export const sizeLabel=(w=N,d=D)=>w+' × '+d+' · '+(w*d).toLocaleString('vi-VN')+' ô'
