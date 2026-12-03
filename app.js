const loadjoke = async () =>{
    try{
        const chucknorisfetch = await fetch("https://api.chucknorris.io/jokes/random",{
            headers: {
                Accept : "application/json"
            }
        });

    const jokesdata = await chucknorisfetch.json();
    document.getElementById('loadanotherjoke').innerHTML = `<h3>${jokesdata.value}</h3>`;

    }
    catch(error){
        console.log(error)
    }
}
document.getElementById('loadjokesbtn').addEventListener("click",loadjoke);