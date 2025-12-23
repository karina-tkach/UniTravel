import {Stars} from "./Stars.jsx";
import { Info } from "lucide-react";
import { Link } from "react-router-dom";

export function ItemCard({ item, path, isSavable = false, onSave = () => {},
                         checkIn = null, checkOut = null}) {

    return (
        <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all flex flex-col p-2">
            <div className="relative overflow-hidden rounded-2xl">
                {item.imageUrl && (
                    <img
                        src={item.imageUrl}
                        alt={item.label}
                        className="w-full h-60 object-cover transform transition-transform duration-300 hover:scale-105"
                    />
                )}
                {isSavable && (
                <button
                    onClick={onSave}
                    className="absolute top-3 right-3
             px-2 rounded-lg
             bg-gray-300/40 hover:bg-gray-300/70
             text-gray-800 hover:text-red-500
             text-2xl transition">
                    ♥
                </button>
                    )}
            </div>

            <div className="flex flex-col flex-grow">
                <h1
                    className="mt-3 text-2xl font-bold text-green-800 flex items-center justify-between hover:text-green-600"
                >
                    {item.label}
                </h1>
                <p className="mt-1 text-gray-600 flex items-center gap-2">
                    Локація: {item.city}
                </p>
                <div className="mt-auto flex flex-col gap-2">
                { !isSavable && (
                <p className="mt-1 text-gray-600 flex items-center gap-2">
                    <Info className="w-4 h-4 text-green-500" />
                    {Math.round(item.price)} грн
                </p>
                )}

                <div className="flex w-full row justify-end gap-2">
                <Stars rating={item.reviewScore} />
                </div>

                <Link
                    to={path}
                    state={{ checkIn: checkIn, checkOut: checkOut }}
                    className="w-full bg-blue-800 text-white py-2 rounded-lg mt-3 flex items-center justify-center hover:bg-blue-900"
                >
                    Детальніше
                </Link>
                </div>
            </div>
        </div>

    );
}
