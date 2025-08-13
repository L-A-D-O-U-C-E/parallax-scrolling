(() =>{
  function onScroll(){
    const moonElem = document.querySelector('.moon');
    const wishElem = document.querySelector('.wish');

    moonElem.style.transform =`translate(${window.scrollY * 0.7}%, ${window.scrollY * -0.7}%)`; //คูณ 0.7 พระจันทร์จะเลื่อนขวา ถ้าคูณกับค่าลบ 0.7 เพื่อเลื่อนจากล่างไปบน
    wishElem.style.transform =`translateY(${window.scrollY * -1.2}%)`; //คูณตัวลบเพื่อให้ข้อความโผล่ออกมาสูงขึ้น ยิ่งติดลบสูงยิ่งข้อความยิ่งสูง
  }

  function run(){
    document.addEventListener('scroll', onScroll)
  }
    run();
})();