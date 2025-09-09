import React, { useState } from "react";
import Button from "./Button";
import phoneIcon from "../assets/phone-icon.png";
import messageIcon from "../assets/message-icon.png";
import messageBlackIcon from "../assets/ic_outline-message.png";
import contact from "../assets/contact.svg";

export default function Form() {
    const [name , setName] = useState('')
    const [email , setEmail] = useState('')
    const [text , setText] = useState('')
    const [flag,setFlag] = useState(false)

    function onSumbit(e){
        e.preventDefault()
        setFlag(true)
    }

  return (
    <div className="max-w-6xl mx-auto mb-10 flex">
      <section>
        <form action="" className="w-[472px] mx-10">
          <div className="flex justify-between items-center mt-10">
            <Button btnName="VIA SUPPORT CHAT" image={messageIcon} />
            <Button btnName="VIA CALL" image={phoneIcon} />
          </div>
          <div className="mt-4">
            <Button
              outline="true"
              btnName="VIA EMAIL FORM"
              image={messageBlackIcon}
              width="w-full"
            />
          </div>
          <div className="relative mt-7">
            <label htmlFor="name" className="absolute bg-white top-[-13px] left-[15px] px-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              className="w-full h-[40px] border-2 border-black pl-2"
              onInput={(e)=>setName(e.target.value)}
            />
          </div>
           <div className="relative mt-7">
            <label htmlFor="email" className="absolute bg-white top-[-13px] left-[15px] px-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full h-[40px] border-2 border-black pl-2"
              onInput={(e)=>setEmail(e.target.value)}
            />
          </div>
           <div className="relative mt-7">
            <label htmlFor="text" className="absolute bg-white top-[-13px] left-[15px] px-2">
              Message
            </label>
            <textarea 
              rows='6'
              type="text"
              id="text"
              className="w-full border-2 border-black pl-2 pt-2"
              onInput={(e)=>setText(e.target.value)}
            />
          </div>
          <div className="flex justify-end mt-3">
            <Button btnName="Submit" onClick={onSumbit}/>
          </div>
        </form>

        <p  className={flag?`block`:`hidden`}>{name +' '+email+' '+text}</p>
      </section>
      <section>
        <img src={contact} alt="" />
      </section>
    </div>
  );
}
