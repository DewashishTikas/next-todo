import { createHmac } from "crypto"
export function signCookie(sessionId) {
    const signature = createHmac("sha256", process.env.SECRET).update(sessionId).digest("hex")
    return `${sessionId}.${signature}`
}

export function verifyCookie(cookie) {
    const [sessionId , signatureFromCookie] = cookie.split(".")
    const signature = createHmac("sha256", process.env.SECRET).update(sessionId).digest("hex")
    if(signatureFromCookie === signature){
        return true
    }else{
        return false
    }
}