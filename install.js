let promptEvent
const installed=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone
window.addEventListener('beforeinstallprompt',event=>{
 event.preventDefault()
 promptEvent=event
})
window.addEventListener('appinstalled',()=>{promptEvent=null})
if('serviceWorker' in navigator&&location.protocol==='https:'){
 window.addEventListener('load',()=>navigator.serviceWorker.register('./worker.js').catch(console.warn))
}
export function installation(option,dialog){
 if(installed())return
 option('Cài ứng dụng',async()=>{
  if(promptEvent){
    const event=promptEvent;promptEvent=null
    await event.prompt()
    return
  }
  dialog('Cài ứng dụng','<p><b>Android, Chrome hoặc Edge</b></p><p>Mở trình đơn trình duyệt rồi chọn Cài đặt ứng dụng hoặc Thêm vào màn hình chính.</p><p><b>iPhone hoặc iPad</b></p><p>Mở bằng Safari, nhấn Chia sẻ rồi chọn Thêm vào MH chính.</p><p>Bản lưu nằm trên từng trình duyệt. Dùng Xuất bố trí JSON để chuyển sang máy khác.</p>')
 })
}