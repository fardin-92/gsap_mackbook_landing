import React from 'react'
import useMackbookStore from "../store";
import clsx from 'clsx';
import {Canvas} from "@react-three/fiber";
import MackbookModel14 from "./models/Macbook-14.jsx";
import {OrbitControls} from "@react-three/drei";
import StudioLights from "./three/StudioLights.jsx";
import ModelSwitcher from "./three/ModelSwitcher.jsx";
import {useMediaQuery} from "react-responsive";
const ProductViwer = () => {
const {color,setColor,scale,setScale} = useMackbookStore();
const isMobile = useMediaQuery({query : "(max-width: 1024px)"});
    return (
        <section id={"product-viewer"}>
            <h2>Take A  Closer Look</h2>
            <div className={"controls"}>

                <div className={"flex-center gap-5 mt-5"}>
                    <div className={"color-control"}>
                        <div onClick={() => setColor('#adb5bd')}
                             className={clsx('bg-neutral-300',color === '#adb5bd' && 'active')}>

                        </div>

                        <div onClick={() => setColor('#2e2c2e')}
                             className={clsx('bg-neutral-900',color === '#2e2c2e' && 'active')}>

                        </div>
                    </div>
                    <div className={"size-control"}>
                        <div onClick={() => setScale(0.06)}
                             className={clsx(scale === 0.06 ? 'bg-white text-black' : 'bg-transparent text-white')}>
                            <p>14"</p>
                        </div>

                        <div onClick={() => setScale(0.08)}
                             className={clsx(scale === 0.08 ? 'bg-white text-black' : 'bg-transparent text-white')}>
                            <p>16"</p>
                        </div>

                    </div>
                </div>
            </div>
        <Canvas id={"canvas"} camera={{
            position: [0, 0.65, 6],
            fov: 32,
            near: 0.1,
            far: 200
        }}>
        <StudioLights />


            <ModelSwitcher
                scale={scale}       // FIXED
                isMobile={isMobile}
            />

            </Canvas>
        </section>

    )
}
export default ProductViwer;
