"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { RxCross1 } from "react-icons/rx";
import { Button } from "@/components/ui/button";

export default function ErrorModal({message, onClose}: {message: string, onClose: () => void}) {

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = previousOverflow;
        };
  }, []);

    return createPortal(
        <div className="fixed inset-0 z-200 flex items-center justify-center min-w-max min-h-max bg-black/20">
            <div className="relative pt-5 flex flex-col items-center gap-2 text-white p-4 shadow-black/10 shadow-md rounded-md bg-gradient-to-r from-primary/80 from-0% via-secondary/80 via-110% to-secondary/80 to-100%">
                <div className="font-momo text-2xl">
                    {message}
                </div>
                <Button className="rounded-md max-w-max max-h-8.5 border-none font-roboto bg-black/30 hover:bg-black/40 backdrop-blur-3xl hover:cursor-pointer" onClick={onClose}>Close</Button>
            </div>
        </div>,
    document.body
    );
}