import React, {useEffect,useRef} from 'react'

const Hero = () => {
    const vidioref = useRef();


    useEffect(() => {
        if(vidioref.current) vidioref.current.playbackRate = 2;
    },[]);
    return <section id={"hero"}>
        <div>
            <h1>MackBook Pro</h1>
            <img src={"title.png"} alt={"MackBook Title"} />
        </div>

        <video
            ref={vidioref}
            src="/videos/hero.mp4"
            autoPlay
            muted
            playsInline
            loop
        ></video>
        <button>Buy</button>

        <p>From $1399 or $134/month for 12 months</p>
    </section>


}
export default Hero
