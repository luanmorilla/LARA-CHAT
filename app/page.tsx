
"use client"

import { useEffect, useRef, useState } from "react"

export default function Home(){

const linkVip="https://linkpriv.com/cf32d1cd-dab5-425c-83be-6b6f7c99dd3b"

const abertura=[
"Oi 😊 vi que você veio pelo meu privado.",
"Tenho um acesso exclusivo que não deixo aberto sempre.",
"Me diz uma coisa... você quer ver uma amostra primeiro ou já quer acesso direto?"
]

const [msgs,setMsgs]=useState<any[]>([])
const [step,setStep]=useState(0)
const [typing,setTyping]=useState(false)
const [choices,setChoices]=useState(false)
const [offer,setOffer]=useState(false)
const [objection,setObjection]=useState(false)

const bottomRef=useRef<any>(null)

function scrollBottom(){
 setTimeout(()=>{
 bottomRef.current?.scrollIntoView({behavior:'smooth'})
 },300)
}

useEffect(()=>{
scrollBottom()
},[msgs,typing])

useEffect(()=>{
if(step<abertura.length){
setTyping(true)

setTimeout(()=>{
setTyping(false)

setMsgs(prev=>[
...prev,
{from:'lara',text:abertura[step]}
])

if(step===2){
setChoices(true)
}

setStep(step+1)

},1800+Math.random()*2500)
}
},[step])

function responder(opcao:string){

setMsgs(prev=>[
...prev,
{from:'user',text:opcao}
])

setChoices(false)

const roteiro=[
"Perfeito. Vou te explicar rapidinho.",
"O pack inclui conteúdos privados e acesso liberado automático.",
"Quem entra hoje pega o valor promocional antes de subir.",
"Vou te mostrar uma amostra rápida 👇"
]

let delay=1500

roteiro.forEach((msg)=>{
setTimeout(()=>{

setTyping(true)

setTimeout(()=>{
setTyping(false)

setMsgs(prev=>[
...prev,
{from:'lara',text:msg}
])

},1800)

},delay)

delay+=3200

})

setTimeout(()=>{
setMsgs(prev=>[
...prev,
{from:'lara',video:'/teaser.mp4'}
])
},15000)

setTimeout(()=>{
setTyping(true)

setTimeout(()=>{
setTyping(false)

setMsgs(prev=>[
...prev,
{from:'lara',text:'Se você gostou da amostra, o pack completo está liberado por apenas 19,90 hoje.'},
{from:'lara',text:'É menos que muita coisa do dia a dia e o acesso libera na hora.'},
{from:'lara',text:'Coloca seu email, copia o código e paga que o sistema entrega automático.'}
])

setOffer(true)
setObjection(true)

},2800)

},19000)

}

function tratarObjecao(){
setObjection(false)

setMsgs(prev=>[
...prev,
{from:'user',text:'Tenho dúvida antes de entrar'}
])

setTimeout(()=>{
setTyping(true)

setTimeout(()=>{
setTyping(false)

setMsgs(prev=>[
...prev,
{from:'lara',text:'Fica tranquilo 😊 o acesso é automático após o pagamento.'},
{from:'lara',text:'Você recebe imediatamente e entra no mesmo instante.'},
{from:'lara',text:'Se você chegou até aqui, vale aproveitar o valor promocional.'}
])

setOffer(true)

},2800)

},1200)
}

return(
<div className='min-h-screen bg-[#efeae2] flex justify-center items-center'>

<div className='w-full max-w-md h-screen bg-[#efeae2] flex flex-col shadow-2xl'>

<div className='bg-green-600 text-white p-4 flex items-center gap-3 shadow'>
<img
src='/lara.jpg'
className='w-12 h-12 rounded-full border-2 border-white object-cover'
/>

<div>
<div className='font-bold text-lg'>
Lara Fernandes
</div>
<div className='text-sm'>
online agora 🟢
</div>
</div>
</div>

<div className='flex-1 overflow-auto p-4 space-y-4'>

{msgs.map((m:any,i:number)=>(
<div
key={i}
className={
m.from==='lara'
?'bg-white p-3 rounded-2xl shadow-md max-w-xs text-gray-900 font-medium'
:'bg-green-100 p-3 rounded-2xl ml-auto max-w-xs text-gray-900 font-medium'
}
>

{m.video ? (
<video
controls
autoPlay
muted
playsInline
className='rounded-2xl max-w-full'
>
<source src={m.video} type='video/mp4'/>
</video>
):(
<>{m.text}</>
)}

</div>
))}

{typing &&(
<div className='bg-white p-3 rounded-2xl shadow-md max-w-xs animate-pulse'>
Lara está digitando...
</div>
)}

<div ref={bottomRef}></div>

</div>

{choices &&(
<div className='p-4 bg-white space-y-3'>

<button
onClick={()=>responder('Quero ver amostra 👀')}
className='w-full bg-pink-600 text-white p-4 rounded-2xl font-bold shadow-lg'
>
Ver amostra primeiro 👀
</button>

<button
onClick={()=>responder('Quero acesso direto ⚡')}
className='w-full bg-indigo-600 text-white p-4 rounded-2xl font-bold shadow-lg'
>
Quero acesso direto ⚡
</button>

</div>
)}

{offer &&(
<div className='p-4 bg-white space-y-3'>

<a
href={linkVip}
target='_blank'
className='block text-center bg-red-600 text-white p-4 rounded-2xl font-bold shadow-lg hover:scale-105 duration-300'
>
LIBERAR ACESSO AGORA 🔓
</a>

<a
href={linkVip}
target='_blank'
className='block text-center bg-pink-600 text-white p-4 rounded-2xl font-bold shadow-lg hover:scale-105 duration-300'
>
ENTRAR COM VALOR PROMOCIONAL 💳
</a>

{objection &&(
<button
onClick={tratarObjecao}
className='w-full border-2 border-gray-300 p-4 rounded-2xl font-semibold'
>
Tenho uma dúvida antes
</button>
)}

</div>
)}

</div>
</div>
)
}
