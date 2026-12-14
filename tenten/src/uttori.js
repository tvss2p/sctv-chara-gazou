// 3D用の追加表情。目と口だけを描き、頬の位置と本体色は既存の面に合わせる。
export function uttori(g){
 g.save()
 g.fillStyle='#2ac8c9';g.fillRect(55,41,130,89);g.fillRect(79,108,74,61)
 const stroke=(w,x,y,...points)=>{
  g.beginPath();g.moveTo(x,y);g.bezierCurveTo(...points);g.lineCap='round';g.strokeStyle='#130e0d';g.lineWidth=w;g.stroke()
 }
 for(let i=0;i<2;i++){
  g.save();g.translate(i?164:73,i?-2:0);g.scale(i?-1:1,1)
  stroke(4.7,-14,75,-7,76,2,74,9,68)
  stroke(6.4,-18,96,-11,104,4,108,16,99)
  g.restore()
 }
 stroke(5.6,98,126,104,143,126,144,133,125)
 g.restore()
}
export function makerFace(img){
 const c=document.createElement('canvas');c.width=img.width;c.height=img.height
 const g=c.getContext('2d');g.drawImage(img,0,0)
 g.scale(img.width/490,img.height/490);g.translate(4,5.5);g.scale(1.045,1.045)
 uttori(g)
 return c
}
