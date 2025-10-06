var send_bubg = document.getElementById('send_bubg')
var value = document.getElementById('value')
var id = document.getElementById('id')
var sendFreeFire = document.getElementById('sendFreeFire')
var valuef = document.getElementById('valuef')
var idf = document.getElementById('idf')
var idd = document.getElementById('idd')
var valued = document.getElementById('valued')
var sendDeltaForce = document.getElementById('sendDeltaForce')
var bubg = 'bubg_uc'
var freefire = 'diamond_freefire'
var deltaForce = 'deltaforce_diamond'
function onchange(item , item1 , item2 , item3) {
    item1.onchange = function () {
        item.href = `https://wa.me/201014937108?text=${item3}(${item1.value})ID(${item2.value})`
    }
    item2.onchange = function () {
        item.href = `https://wa.me/201014937108?text=${item3}(${item1.value})ID(${item2.value})`
    }
}
onchange(send_bubg , value , id , bubg)
send_bubg.onclick = function (){
    value.value = ''
    id.value = ''
}
onchange(sendFreeFire , valuef , idf , freefire)
send_bubg.onclick = function (){
    valuef.value = ''
    idf.value = ''
}
onchange(sendDeltaForce , valued, idd , deltaForce)
send_bubg.onclick = function (){
    valued.value = ''
    idd.value = ''
}