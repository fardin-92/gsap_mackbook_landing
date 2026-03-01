import React, {useRef} from 'react'
import {PresentationControls} from "@react-three/drei";
import MacbookModel16 from "../models/Macbook-16.jsx";
import MackbookModel14 from "../models/Macbook-14.jsx";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
const ANIMATION_DURATION = 1;
const OFFSET_DISTANCE = 5;


const fadeMeshes = (group, opacity) => {
    if (!group) return;

    group.traverse((child) => {
        if (child.isMesh) {
            child.material.transparent = true;
            gsap.to(child.material, {
                opacity: opacity,
                duration: ANIMATION_DURATION
            });
        }
    });
};
const moveGroup = (group, x) => {
    if (!group) return;

    gsap.to(group.position, {
        x: x,
        duration: ANIMATION_DURATION
    });
};
const ModelSwitcher = ({scale , isMobile}) => {
    const smalllMackbookRef = useRef();
    const largeMackbookRef = useRef();
    const controlsConfig ={
        snap:true,
        speed:1,
        zoom:1,
        azimuth:[-Infinity,Infinity],
        config:{mass:1,tension:0,friction:26}
    }
    const SCALE_LARGE_DESKTOP = 0.08;
    const SCALE_LARGE_MOBILE = 0.05;

    const showLargeMacbook =
        scale === SCALE_LARGE_DESKTOP || scale === SCALE_LARGE_MOBILE;
    useGSAP(() => {
        if (showLargeMacbook) {
            // Show large MacBook
            moveGroup(smalllMackbookRef.current, -OFFSET_DISTANCE);
            moveGroup(largeMackbookRef.current, 0);

            fadeMeshes(smalllMackbookRef.current, 0);
            fadeMeshes(largeMackbookRef.current, 1);
        } else {
            // Show small MacBook
            moveGroup(smalllMackbookRef.current, 0);
            moveGroup(largeMackbookRef.current, OFFSET_DISTANCE);

            fadeMeshes(smalllMackbookRef.current, 1);
            fadeMeshes(largeMackbookRef.current, 0);
        }
    }, [scale]);
    return (
        <>
            <PresentationControls {...controlsConfig}>
                <group ref={largeMackbookRef}>
                    <MacbookModel16 scale={isMobile ? 0.05 : 0.08} />
                </group>
            </PresentationControls>
            <PresentationControls {...controlsConfig}>
                <group ref={smalllMackbookRef}>
                    <MackbookModel14 scale={isMobile ? 0.03 : 0.06} />
                </group>
            </PresentationControls>
        </>
    )
}
export default ModelSwitcher
