'use client'

import Image from "next/image"
import Script from "next/script"
import { trackLead } from "@/lib/track"
import { useState } from "react"
import Turnstile from "@/components/Turnstile"

export default function ZeroDown(){

const [submitted,setSubmitted] = useState(false)
const [sending,setSending] = useState(false)
const [index,setIndex] = useState(0)

const photos = [
// Example-home photos already in /public/images (the 808 Cockrel set was never
// added to the repo, so every slide 404'd).
"/images/listing-exterior.webp",
"/images/listing-living.webp",
"/images/listing-kitchen.webp",
"/images/listing-backpatio.webp"
]

async function submitLead(e:any){
e.preventDefault()

if(sending) return
setSending(true)

const formData = new FormData(e.target)

try {
// Send the lead straight to the GRID backend (Messages inbox + CRM lead).
const res = await fetch(
"https://portal.thegridre.com/api/public/contact/submit",
{
method:"POST",
headers:{ "Content-Type":"application/json"},
body:JSON.stringify({
site: "ZeroDown",
site_key: "150d6505d2c0416481881cf6e24f6937",
name: formData.get("name"),
email: formData.get("email"),
phone: formData.get("phone"),
interest: "ZeroDown program",
// Anti-bot honeypot + timing trap. [[bot-spam-defense]]
website: formData.get("website"),
form_rendered_at: formData.get("form_rendered_at"),
cf_turnstile_response: formData.get("cf-turnstile-response"),
})
}
)
if(!res.ok) throw new Error(`Submit failed with status ${res.status}`)

trackLead('zerodown')

setSubmitted(true)
} catch(err){
console.error("ZeroDown submit error:", err)
setSending(false)
alert("There was a problem submitting the form. Please try again.")
}
}

function next(){
setIndex((index+1)%photos.length)
}

function prev(){
setIndex((index-1+photos.length)%photos.length)
}

return(

<>

<Script id="meta-pixel" strategy="afterInteractive">
{`
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];
t=b.createElement(e);t.async=true;
t.src=v;
s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1258776576443528');
fbq('trackSingle', '1258776576443528', 'PageView');
`}
</Script>

<div style={{fontFamily:"system-ui",background:"#f6f7f9"}}>

{/* NAV */}

<div style={{
display:"flex",
alignItems:"center",
gap:"10px",
padding:"20px",
maxWidth:"1100px",
margin:"auto"
}}>
<Image src="/brand/grid_icon.png" alt="GRID" width={36} height={36}/>
</div>


{/* IMAGE SLIDER */}

<div style={{
maxWidth:"1100px",
margin:"auto",
padding:"20px"
}}>

<div style={{position:"relative"}}>

<Image
src={photos[index]}
alt={["Home exterior","Living room","Kitchen","Back patio"][index]}
width={900}
height={600}
style={{width:"100%",height:"auto",borderRadius:"8px"}}
/>

<button
onClick={prev}
style={{
position:"absolute",
top:"50%",
left:"10px",
background:"white",
border:"none",
padding:"10px",
cursor:"pointer"
}}
>
‹
</button>

<button
onClick={next}
style={{
position:"absolute",
top:"50%",
right:"10px",
background:"white",
border:"none",
padding:"10px",
cursor:"pointer"
}}
>
›
</button>

</div>

</div>


{/* HERO */}

<div style={{
background:"#0f2e4d",
color:"white",
padding:"50px 20px"
}}>

{/* Stacks on phones; two equal columns from md up. minmax(0,1fr) lets the
    columns shrink below their content so nothing hangs off a narrow screen. */}
<div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">

<div>

<h1 style={{fontSize:"40px",marginBottom:"10px"}}>
Buy a Norman Home With $0 Down
</h1>

<p style={{fontSize:"18px"}}>
This home may qualify for the Cleveland County Home Loan Authority
first-time buyer down payment assistance program.
</p>

<div style={{fontSize:"34px",fontWeight:700}}>
$150,000
</div>

<div style={{fontSize:"26px",color:"#80e27e",fontWeight:700}}>
≈ $1,175/month*
</div>

<p>
3 Bed • 1 Bath • Norman OK
</p>

</div>


{/* FORM */}

<div style={{
background:"white",
color:"#222",
borderRadius:"10px",
padding:"30px",
boxShadow:"0 6px 20px rgba(0,0,0,0.15)"
}}>

{submitted ? (

<div style={{textAlign:"center"}}>

<h2>Request Received</h2>

<p>
Our team will reach out shortly with details about this home.
</p>

</div>

) : (

<form onSubmit={submitLead} style={{display:"grid",gap:"10px"}}>
{/* Anti-bot honeypot (off-screen, not tabbable) + timing trap. */}
<div style={{position:"absolute",left:"-9999px"}} aria-hidden="true">
<label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
</div>
<input type="hidden" name="form_rendered_at" defaultValue={Date.now()} />

<input
name="name"
aria-label="Name" placeholder="Name"
required
style={{padding:"12px"}}
/>

<input
name="email"
aria-label="Email" placeholder="Email"
required
style={{padding:"12px"}}
/>

<input
name="phone"
aria-label="Phone" placeholder="Phone"
style={{padding:"12px"}}
/>

{/* Cloudflare Turnstile — bot check. [[bot-spam-defense]] */}
<Turnstile />

<button
type="submit"
style={{
background:"#1f7a3a",
color:"white",
border:"none",
padding:"14px",
fontSize:"18px",
borderRadius:"6px",
cursor:"pointer"
}}
>
Request Information
</button>

</form>

)}

</div>

</div>

</div>


{/* PAYMENT */}

<div style={{
maxWidth:"1100px",
margin:"auto",
padding:"40px 20px"
}}>

<div style={{
background:"white",
padding:"30px",
borderRadius:"10px"
}}>

<h2>Estimated Monthly Payment</h2>

<p>

Principal & Interest: $875<br/>
Estimated Taxes: $180<br/>
Estimated Insurance: $120

</p>

<p style={{fontSize:"12px",color:"#555"}}>
*Payment example is an estimate only and based on current
rates, taxes, and insurance.
</p>

</div>

</div>


{/* MLS LINK */}

<div style={{
maxWidth:"1100px",
margin:"auto",
padding:"0 20px 60px",
textAlign:"center"
}}>

<a
href="https://portal.onehome.com/en-US/property/aotf~1154343390~MLSGATEWAY"
target="_blank"
style={{
display:"inline-block",
background:"#0f2e4d",
color:"white",
padding:"16px 28px",
borderRadius:"8px",
textDecoration:"none",
fontWeight:600
}}
>
View Full Listing Photos
</a>

<p style={{fontSize:"13px",color:"#666",marginTop:"20px"}}>
Listing courtesy of David Briscoe, Keller Williams Realty Elite.
Information is deemed reliable but not guaranteed. Buyer to verify all information.
</p>

</div>

</div>

</>

)

}