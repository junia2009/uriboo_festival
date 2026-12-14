const $=id=>document.getElementById(id)
export function memories(view,tone,freeze){
 const wish=$('compose'),photo=$('print'),input=$('message')
 let post=null,pending=false,src='',resume=null
 function releaseImage(){
  if(src)URL.revokeObjectURL(src)
  src='';$('shot').removeAttribute('src')
 }
 function requestShot(){
  if(pending||photo.open||wish.open)return
  freeze();pending=true
 }
 $('take').onclick=$('riverShot').onclick=requestShot
 $('dismissShot').onclick=()=>photo.close()
 photo.onclose=()=>{releaseImage();freeze()}
 $('cancelWish').onclick=()=>wish.close()
 wish.onclose=()=>{input.value='';input.oninput();post=null;freeze()}
 for(const button of wish.querySelectorAll('[data-preset]'))button.onclick=()=>{
  input.value=button.textContent;input.dispatchEvent(new Event('input'))
 }
 input.oninput=()=>{$('previewText').textContent=Array.from(input.value.trim()).slice(0,12).join('')||'また来年も'}
 $('sendWish').onclick=()=>{
  const send=post,message=$('previewText').textContent
  wish.close();send?.(message)
 }
 return {
  compose(boat,done){
   freeze();post=done
   $('wishHeading').textContent=boat?'灯籠に願いを':'絵馬に願いを'
   $('sendWish').textContent=boat?'川へ流す':'奉納する'
   input.value='';input.oninput();wish.showModal()
  },
  get busy(){return photo.open||wish.open||pending},
  requestShot,
  // Capture the GPU canvas in the same frame, before the back buffer is cleared.
  afterRender(location){
   if(!pending||resume)return
   resume=true;tone(630,.08,.05,225)
   view.toBlob(file=>{
    pending=false;resume=null
    if(!file)return
    releaseImage();src=URL.createObjectURL(file)
    $('shot').src=src;$('saveShot').href=src
    $('saveShot').download='うりぼう夏まつり-'+location+'-'+Date.now()+'.jpg'
    $('shotTitle').textContent='うりぼう夏まつり　／　'+location
    photo.showModal()
   },'image/jpeg',.95)
  }
 }
}
