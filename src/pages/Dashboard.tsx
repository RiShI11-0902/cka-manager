import { Card, CardContent } from "@/components/ui/card"
import { useNavigate } from "react-router-dom"

export default function Dashboard() {
    const navigate = useNavigate()

    const cards = [
        { name: "Student Registration", path: "/registration" },
        { name: "Inventory", path: "/inventory" },
        { name: "Financial Year", path: "/financial-year" },
        { name: "Bill", path: "/bill" },
    ]

    return (
        <>
            <div className="min-h-screen p-6 bg-gradient-to-br from-white via-slate-100 to-slate-200">
                {/* Top-left heading */}
                <h1 className="text-3xl font-bold text-slate-800 mb-8">Dashboard</h1>

                {/* Centered card section */}
                <div className="flex items-center justify-center h-[calc(100vh-5rem)]">
                    <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-6">
                        {cards.map((card, index) => (
                            <Card
                                key={index}
                                onClick={() => navigate(card.path)}
                                className="cursor-pointer hover:shadow-lg transition h-32 flex items-center justify-center bg-white rounded-xl border border-slate-200 hover:bg-slate-50"
                            >
                                <CardContent className="text-center text-xl font-semibold text-slate-700">
                                    {card.name}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>

        </>
    )
}
