import React, { useState } from 'react'
import Input from './Comp/Input'

const App = () => {
    const [form, SetForm] = useState({
        username: "",
        email: "",
        password: ""
    })

    const Handler = () => {
        SetForm({
            username: "",
            email: "",  
            password: ""
        })

    }
    return (
        <div id='Signup' className="p-4 shadow-2xl w-[300px]">
            <h1 className='mt-2 mb-2 font-bold text-2xl'>Sign Up</h1>

            <div className='mt-4 mb-4'>
                <Input type={"text"} placeholder={"Enter Your Name"} value={form.username} handler={SetForm} name="username" />
                <Input type={"text"} placeholder={"Enter Your Email"} value={form.email} handler={SetForm} name="email" />
                <Input type={"text"} placeholder={"Enter Your Password"} value={form.password} handler={SetForm} name="password" />
            </div>

            <button onClick={Handler} className='bg-blue-500 py-2 px-5 text-white font-bold cursor-pointer rounded'>Signup</button>

        </div>
    )
}

export default App