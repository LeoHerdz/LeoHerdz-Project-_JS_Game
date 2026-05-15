
    const targets = [

        { x:1100, y:340, radius:35, correct:true },

        { x:1380, y:450, radius:35, correct:false },
        { x:1680, y:150, radius:35, correct:false },

        { x:1050, y:600, radius:35, correct:false }

        ]


    const wolves = [

        { x:275, y:450, radius:35 },

        { x:570, y:900, radius:35 },

        { x:1520, y:330, radius:35 }

        ]


    let timeLeft = 60

    let gameOver = false

    let activeWolf = null
    let wolfClicked = false

    const timerDisplay =
    document.getElementById("timer")

    const gameImage =
    document.getElementById("gameImage")

    const imgContainer =
    document.getElementById("img-container")

    const blackout =
    document.getElementById("blackout")

    const wolfGlow =
    document.getElementById("wolfGlow")


    function updateTimer(){

    let minutes = Math.floor(timeLeft / 60)

    let seconds = timeLeft % 60

    seconds =
    seconds < 10 ? "0" + seconds : seconds

    timerDisplay.textContent =
    `Time Left: ${minutes}:${seconds}`

    if(timeLeft <= 0){

    clearInterval(countdown)

    gameOver = true

    timerDisplay.textContent =
    "The Wolves Won..."

    alert("Game Over! You couldnt find Po.")

    }
    }

    const countdown = setInterval(() => {

        if(!gameOver){

            timeLeft--
            updateTimer()
            }
        }, 1000)

    updateTimer()



    gameImage.addEventListener("click", function(e){

        if(gameOver) return

        const rect = this.getBoundingClientRect()

        const scaleX =  this.naturalWidth / rect.width

        const scaleY = this.naturalHeight / rect.height

        const x =(e.clientX - rect.left) * scaleX

        const y = (e.clientY - rect.top) * scaleY

    

        if(activeWolf){

            const wolfDist = Math.sqrt(
            (x - activeWolf.x) ** 2 +
            (y - activeWolf.y) ** 2
            )

            if(wolfDist < activeWolf.radius){

                wolfClicked = true

                activeWolf = null

                alert("🐺 You scared away the wolf!")

                return
                }
            }



        let hit = false

        targets.forEach(t => {

            const dist = Math.sqrt(
            (x - t.x) ** 2 +
            (y - t.y) ** 2
            )

            if(dist < t.radius){

                hit = true

                if(t.correct){

                clearInterval(countdown)
                gameOver = true
             alert("🎯 YOU FOUND PO!")

                }else{

                    timeLeft -= 20

                    if(timeLeft < 0) timeLeft = 0
                    alert("😈 Fake Po! -20 seconds")
                    updateTimer()
                    }
                }
            })

        if(!hit){

            timeLeft -= 10

            if(timeLeft < 0) timeLeft = 0

            alert("❌ Missed! -10 seconds")

            updateTimer()
        }

    })

    

    function activateWolf(){

    if(gameOver) return

    activeWolf =
    wolves[Math.floor(Math.random() * wolves.length)]

    wolfClicked = false

    const rect =
    gameImage.getBoundingClientRect()

    const scaleX =
    rect.width / gameImage.naturalWidth

    const scaleY =
    rect.height / gameImage.naturalHeight

    wolfGlow.style.left =
    (activeWolf.x * scaleX - 45) + "px"

    wolfGlow.style.top =
    (activeWolf.y * scaleY - 45) + "px"

    /* wolf attack glow*/
    wolfGlow.style.display = "block"
    setTimeout(() => {
        wolfGlow.style.display = "none"
        }, 800)

    /* PLAYER HAS 5 SECONDS */

    setTimeout(() => {

    if(!wolfClicked && !gameOver){

    triggerBlackout()

    }

    }, 2500)

    }

    /* black screen*/

    function triggerBlackout(){
            blackout.style.opacity = "1"
            setTimeout(() => {
            blackout.style.opacity = "0"

        }, 4000)

    }

    /* wolf loop*/

    setInterval(() => {

        if(!gameOver){

                activateWolf()
            }
        }, 4000)
