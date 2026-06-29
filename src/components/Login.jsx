import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

import bg from "../assets/wedding-bg.jpg";

export default function Login() {

    const navigate = useNavigate();

    const [form,setForm]=useState({

        name:"",
        email:"",
        phone:""

    });

    async function saveProfile() {

        await api.post("/profile", {

            ...form,

            phone: `+91${form.phone}`

        });

        navigate("/chat");

    }

    return(

        <div
            className="min-h-screen bg-cover bg-center flex justify-center items-center"
            style={{

                backgroundImage:`url(${bg})`

            }}
        >

            <div className="absolute inset-0 bg-black/40"/>

            <div
                className="
                relative
                bg-white/20
                backdrop-blur-xl
                border
                border-white/30
                rounded-3xl
                p-10
                w-[450px]
                shadow-2xl
                "
            >

                <h1
                    className="
                    text-white
                    text-4xl
                    font-bold
                    text-center
                    "
                >

                    AI Wedding Planner

                </h1>

                <p
                    className="
                    text-white/80
                    text-center
                    mt-3
                    mb-8
                    "
                >

                    Plan your dream wedding effortlessly.

                </p>

                <input

                    placeholder="Full Name"

                    className="w-full p-4 rounded-xl mb-5 outline-none"

                    value={form.name}

                    onChange={(e)=>

                        setForm({

                            ...form,

                            name:e.target.value

                        })

                    }

                />

                <input

                    placeholder="Email Address"

                    className="w-full p-4 rounded-xl mb-5 outline-none"

                    value={form.email}

                    onChange={(e)=>

                        setForm({

                            ...form,

                            email:e.target.value

                        })

                    }

                />

                <div className="mb-6">
                    <label className="block mb-2 text-sm font-medium text-gray-700">
                        Phone Number
                    </label>

                    <div className="flex">
                        <div className="flex items-center px-4 border border-r-0 rounded-l-lg bg-gray-100 text-gray-700 font-medium">
                            +91
                        </div>

                        <input
                            type="tel"
                            maxLength={10}
                            className="w-full border rounded-r-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="9876543210"
                            value={form.phone}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    phone: e.target.value.replace(/\D/g, "")
                                })
                            }
                        />
                    </div>
                </div>
                <button

                    onClick={saveProfile}

                    className="
                    w-full
                    bg-yellow-600
                    hover:bg-yellow-700
                    transition
                    duration-300
                    text-white
                    font-semibold
                    py-4
                    rounded-xl
                    "

                >

                    Continue

                </button>

            </div>

        </div>

    );

}