
export function helloFile(){
    try {
        res.send("Hello File")
    } catch (error) {
        res.status(500).send("Yo! Server is down!")
        console.log(error);
    }
}

// export function 