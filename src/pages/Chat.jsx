import { useState } from "react";

import api from "../services/api";

import PackageCard from "../components/PackageCard";

export default function Chat() {

    const [message, setMessage] = useState("");

    const [response, setResponse] = useState(null);

    const [loading, setLoading] = useState(false);

    async function sendMessage() {

        if (!message.trim()) return;

        setLoading(true);

        try {

            const res = await api.post("/chat", {

                message,

            });

            setResponse(res.data);

        }

        catch (err) {

            console.error(err);

            alert("Something went wrong.");

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div className="min-h-screen bg-slate-100">

            <div className="max-w-7xl mx-auto py-10 px-5">

                <h1 className="text-4xl font-bold mb-8">

                    AI Wedding Planner

                </h1>

                <div className="flex gap-4">

                    <input

                        className="flex-1 border rounded-lg p-4"

                        placeholder="Need wedding in Chennai for 500 guests under 5 lakhs"

                        value={message}

                        onChange={(e)=>setMessage(e.target.value)}

                    />

                    <button

                        onClick={sendMessage}

                        disabled={loading}

                        className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-lg"

                    >

                        {

                            loading

                            ?

                            "Loading..."

                            :

                            "Send"

                        }

                    </button>

                </div>

                {

                    response?.packages && (

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

                            {

                                response.packages.map(

                                    (pkg)=>(

                                        <PackageCard

                                            key={pkg.package_id}

                                            pkg={pkg}

                                        />

                                    )

                                )

                            }

                        </div>

                    )

                }

            </div>

        </div>

    );

}