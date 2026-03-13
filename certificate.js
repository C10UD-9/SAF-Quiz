function downloadCertificate(){

let name=document.getElementById("username").value

if(!name){
alert("Enter your name")
return
}

let canvas=document.createElement("canvas")
canvas.width=1000
canvas.height=700

let ctx=canvas.getContext("2d")

ctx.fillStyle="#0b2138"
ctx.fillRect(0,0,1000,700)

ctx.fillStyle="#4fc3f7"
ctx.font="40px Arial"
ctx.fillText("Certificate of Completion",300,120)

ctx.font="28px Arial"
ctx.fillStyle="white"
ctx.fillText(name,420,300)

ctx.font="22px Arial"
ctx.fillText("Completed the Sustainable Aviation Fuel Quiz",230,380)

let link=document.createElement("a")

link.download="SAF_Certificate.png"

link.href=canvas.toDataURL()

link.click()

}