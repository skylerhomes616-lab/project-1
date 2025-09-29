"use server"
import { redirect } from "next/dist/server/api-utils";
import React from "react";

const page = async () => {
    const session = await auth()
    if(!session){
        redirect('/auth/sigin')
    }
    return(
        <div className="h-dvh flex items-center justify-center">
            my-profile
        </div>
    )
}

export default page;