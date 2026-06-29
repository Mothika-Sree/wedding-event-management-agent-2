import { useState } from "react";

import api from "../services/api";

import {
    Building2,
    Users,
    Utensils,
    Palette,
    Camera,
    IndianRupee,
    Star
} from "lucide-react";

export default function PackageCard({ pkg }) {

    const [approved, setApproved] = useState(false);

    const [bookingReady, setBookingReady] = useState(false);

    const [completed, setCompleted] = useState(false);

    const [loading, setLoading] = useState(false);

    async function approvePackage() {

        setLoading(true);

        try {

            await api.post(
                `/approve-package/${pkg.package_id}`
            );

            setApproved(true);

        }

        catch (err) {

            console.error(err);

            alert("Failed to approve package.");

        }

        finally {

            setLoading(false);

        }

    }

    async function prepareBooking() {

        setLoading(true);

        try {

            const res = await api.get(
                `/prepare-booking/${pkg.package_id}`
            );

            console.log(res.data);

            setBookingReady(true);

        }

        catch (err) {

            console.error(err);

            alert("Failed to prepare booking.");

        }

        finally {

            setLoading(false);

        }

    }

    async function executeBooking() {

        setLoading(true);

        try {

            const res = await api.post(
                `/execute-booking/${pkg.package_id}`
            );

            console.log(res.data);

            setCompleted(true);

        }

        catch (err) {

            console.error(err);

            alert("Booking execution failed.");

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div className="bg-white rounded-xl shadow-md border p-6">

            <div className="flex items-center gap-2 mb-5">

                <Building2 size={24} />

                <h2 className="text-2xl font-semibold">

                    {pkg.venue}

                </h2>

            </div>

            <div className="space-y-3">

                <div className="flex justify-between">

                    <span className="flex items-center gap-2">

                        <Users size={18} />

                        Guests

                    </span>

                    <span>{pkg.guest_count}</span>

                </div>

                <div className="flex justify-between">

                    <span className="flex items-center gap-2">

                        <Utensils size={18} />

                        Caterer

                    </span>

                    <span>{pkg.caterer}</span>

                </div>

                <div className="flex justify-between">

                    <span className="flex items-center gap-2">

                        <Palette size={18} />

                        Decorator

                    </span>

                    <span>{pkg.decorator}</span>

                </div>

                <div className="flex justify-between">

                    <span className="flex items-center gap-2">

                        <Camera size={18} />

                        Photographer

                    </span>

                    <span>{pkg.photographer}</span>

                </div>

                <hr />

                <div className="flex justify-between">

                    <span className="flex items-center gap-2">

                        <IndianRupee size={18} />

                        Total Cost

                    </span>

                    <span>

                        ₹{pkg.total_cost.toLocaleString()}

                    </span>

                </div>

                <div className="flex justify-between">

                    <span className="flex items-center gap-2">

                        <Star size={18} />

                        Package Score

                    </span>

                    <span>{pkg.package_score}</span>

                </div>

            </div>

            <div className="mt-6">

                {

                    !approved && (

                        <button

                            onClick={approvePackage}

                            disabled={loading}

                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"

                        >

                            {

                                loading

                                    ? "Approving..."

                                    : "Approve Package"

                            }

                        </button>

                    )

                }

                {

                    approved && !bookingReady && (

                        <button

                            onClick={prepareBooking}

                            disabled={loading}

                            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg"

                        >

                            {

                                loading

                                    ? "Preparing..."

                                    : "Prepare Booking"

                            }

                        </button>

                    )

                }

                {

                    bookingReady && !completed && (

                        <button

                            onClick={executeBooking}

                            disabled={loading}

                            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg"

                        >

                            {

                                loading

                                    ? "Executing..."

                                    : "Execute Booking"

                            }

                        </button>

                    )

                }

                {

                    completed && (

                        <div className="w-full text-center bg-green-100 border border-green-500 text-green-700 py-3 rounded-lg font-semibold">

                            Booking Submitted Successfully

                        </div>

                    )

                }

            </div>

        </div>

    );

}