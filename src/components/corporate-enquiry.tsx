"use client";
import {useState,type FormEvent} from "react";
import {Button} from "./ui/button";
const business=["Industrial Automation","Joint R&D","Product Development","Technology Integration","Academic Collaboration","Student Research","OEM Collaboration","Other"];
const general=["General Enquiry","Industrial Partnership","Project Development","Research Collaboration","Academic Collaboration","Career Enquiry","Other"];
const field="mt-2 block w-full border border-line bg-paper p-3";
export function CorporateEnquiry({partnership}:{partnership:boolean}){
 const [feedback,setFeedback]=useState("");const [busy,setBusy]=useState(false);
 async function submit(event:FormEvent<HTMLFormElement>){
 event.preventDefault();const form=event.currentTarget;const values=new FormData(form);
 const get=(key:string)=>String(values.get(key)??"").trim();
 const message=[get("type"),get("subject"),get("designation"),get("organizationType"),get("phone"),get("message")].filter(Boolean).join("\n");
 setBusy(true);setFeedback("");
 try{const response=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:get("name"),organization:get("organization"),email:get("email"),interest:partnership?"Business Partnership":get("type").includes("Research")?"Research & Development":"General Enquiry",message,website:get("website")})});const result=await response.json();setFeedback(result.message??(response.ok?"Enquiry received.":"Unable to submit."));if(response.ok)form.reset()}catch{setFeedback("Unable to reach the enquiry service. Please try again.")}finally{setBusy(false)}}
 return <form onSubmit={submit} className="grid max-w-5xl gap-5 bg-surface p-5 sm:grid-cols-2 lg:p-10"><h2 className="font-display text-3xl sm:col-span-2">{partnership?"Partnership enquiry":"Business enquiry"}</h2>
 {[["name",partnership?"Contact person":"Full name"],["organization","Organization"],["email","Business email"],["phone","Phone (optional)"],...(partnership?[["designation","Designation"]]:[])].map(([name,label])=><label key={name}>{label}<input className={field} name={name} required={name!=="phone"} maxLength={100} type={name==="email"?"email":name==="phone"?"tel":"text"}/></label>)}
 {partnership&&<label>Organization type<select required name="organizationType" className={field} defaultValue=""><option value="">Choose a type</option>{["Manufacturing Company","Industrial Organization","OEM","Technology Company","University / College","Research Institution","Startup","Other"].map(v=><option key={v}>{v}</option>)}</select></label>}
 <label>{partnership?"Partnership interest":"Enquiry type"}<select required name="type" className={field} defaultValue=""><option value="">Choose an interest</option>{(partnership?business:general).map(v=><option key={v}>{v}</option>)}</select></label><label>{partnership?"Area of collaboration":"Subject"}<input required maxLength={150} name="subject" className={field}/></label>
 <label className="sm:col-span-2">Message<textarea className={field} required rows={5} minLength={10} maxLength={1800} name="message"/></label><input hidden name="website" tabIndex={-1}/><label className="sm:col-span-2"><input type="checkbox" required/> I agree to AddAuto using these details to respond to my enquiry.</label><Button disabled={busy}>{busy?"Sending…":"Send enquiry"}</Button><p role="status">{feedback}</p></form>
}
