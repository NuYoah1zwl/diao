


// 获取音频元素和开关按钮
const bgMusic = document.getElementById('bgMusic');
const statrAudio = document.querySelector('.playSound')
const closeAudio = document.querySelector('.stopSound')



statrAudio.onclick = function(){
  statrAudio.play()
}


closeAudio.onclick = function(){
  console.log(123456)
  closeAudio.pause()
}