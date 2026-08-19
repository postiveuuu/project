function showTime() {
    var date = new Date();
    var year = date.getFullYear(); 
    var month = (date.getMonth() + 1 +'').padStart(2,'0'); 
    var day = (date.getDate()+'').padStart(2,'0'); 
    var hour = (date.getHours()+'').padStart (2,'0');
    var minute = (date.getMinutes()+'').padStart(2,'0'); 
    var seconds = (date.getSeconds()+'').padStart(2,'0');
    return year + '年' + month + '月' + day + '日&nbsp;' + hour + ':' + minute + ':' + seconds;
  }

setInterval(function() {
document.querySelector('.time').innerHTML = showTime();}, 1000)