export function workflowToImpact(mobile = false, tl, videoBgRef, CosmicImpactRef, heroWrapperRef, layerOneBgRef, WorkflowTitleRef) {
    if (mobile) {
        // Animate video background after mobile card animations finish
        tl.to(videoBgRef.current, {
            top: '30%',
            borderRadius: '20px 20px 0 0',
            ease: 'power2.inOut',
            duration: 1.5,
        }, 6.2);
        tl.to(CosmicImpactRef.current, {
            top: '30%',
            ease: 'power2.inOut',
            duration: 1.5,
        }, 6.2);
        tl.to(heroWrapperRef.current, {
            top: '110%',
            ease: 'power2.inOut',
            duration: 1.5,
        }, 6.2);
        tl.to(layerOneBgRef.current, {
            scale: 1.25,
            y: '20%',
            ease: 'power2.inOut',
            duration: 1.5,
        }, 6.2)
        tl.to(WorkflowTitleRef.current, {
            opacity: 0,
            y: -50,
            ease: 'power2.inOut',
            duration: 1,
        }, 5.7)
    } else {
        // Animate video background after desktop card animations finish
        tl.to(videoBgRef.current, {
            top: '35%',
            borderRadius: '9999px 9999px 0 0',
            ease: 'power2.inOut',
            duration: 1.5,
        }, 4.3);
        tl.to(CosmicImpactRef.current, {
            top: '55%',
            ease: 'power2.inOut',
            duration: 1.5,
        }, 4.3);
        tl.to(layerOneBgRef.current, {
            scale: 1.25,
            y: '20%',
            ease: 'power2.inOut',
            duration: 1.5,
        }, 4.3)
        tl.to(WorkflowTitleRef.current, {
            opacity: 0,
            y: -50,
            ease: 'power2.inOut',
            duration: 1,
        }, 4.3)
        tl.to(heroWrapperRef.current, {
            top: '110%',
            ease: 'power2.inOut',
            duration: 1.5,
        }, 4.5);
    }
}

export function heroToWorkflow(mobile, tl, heroContentRef, astroRef, HelmetRef, heroWrapperRef, heroBgRef, glassRef, WorkflowTitleRef) {
    // Fade & lift hero content
    tl.to(heroContentRef.current, {
        opacity: 0,
        y: -40,
        duration: 0.2,
        ease: 'power2.out',
    }, 0);

    // resize astro
    tl.to(astroRef.current, {
        width: mobile ? '100vh' : '150vh',
        top: mobile ? '-5vh' : '-17vh',
        ease: 'power1.inOut',
    }, 0.07);

    // resize helmet mask
    tl.to(HelmetRef.current, {
        WebkitMaskSize: mobile ? '60vh' : '80vh',
        maskSize: mobile ? '60vh' : '80vh',
        ease: 'power1.inOut',
    }, 0.1);

    // container position
    tl.to(heroWrapperRef.current, {
        top: mobile ? '38vh' : '23vh',
        ease: 'power1.inOut',
    }, 0.2);

    // Subtle bg depth
    tl.to(heroBgRef.current, {
        scale: 1.2,
        ease: 'none',
    }, 0.2);

    // astro glass
    tl.to(glassRef.current, {
        opacity: 1,
        ease: 'power2.inOut',
    }, 0.2);

    // Scale into astro helmet
    tl.to(heroWrapperRef.current, {
        scale: mobile ? 0.30 : 0.25,
        borderRadius: '6px',
        ease: 'power2.inOut',
    }, 0.3);

    tl.fromTo(WorkflowTitleRef.current, {
        opacity: 0,
        y: 30,
        ease: 'power2.inOut',
    }, {
        opacity: 1,
        y: 0,
        ease: 'power2.inOut',
    }, 0.3);

}

export function impactToExplorers(mobile, tl, ImpactTitleRef, impactCards, layerOneBgRef, ImpactCardsRef, impactCtaRef, videoBgRef, CosmicImpactRef, colorOverlayRef) {

    if (mobile) {

        // impact cards animations
        tl.fromTo(ImpactTitleRef.current, {
            opacity: 0,
            y: 30,
            ease: 'power2.inOut',
        }, {
            opacity: 1,
            y: 0,
            ease: 'power2.inOut',
        }, 6.2);
        impactCards.forEach((Children, index) => {
            tl.fromTo(Children.ref.current, {
                y: 200 + index * 100,
                ease: 'power2.inOut',
            }, {
                y: 0,
                ease: 'power2.out',
                duration: 0.6,
            }, 7.2 + (index * 0.4))
        })
        tl.fromTo(impactCtaRef.current, {
            y: 700,
            ease: 'power2.inOut',
            duration: 0.8,
        }, {
            y: 0,
            ease: 'power2.inOut',
            duration: 0.6,
        }, 8.4)




        //start changing the section of impact 
        tl.to(videoBgRef.current, {
            boxShadow: '0 0 50px 10px rgba(184,61,0,1)',
            ease: 'power2.inOut',
            duration: 1.5,
        }, 8.8)
        tl.to(colorOverlayRef.current, {
            opacity: '100%',
            ease: 'power2.inOut',
            duration: 1.5,
        }, 8.8)
        tl.to(ImpactTitleRef.current, {
            opacity: 0,
            y: -50,
            ease: 'power2.inOut',
            duration: 1,
        }, 9.2)
        tl.to(ImpactCardsRef.current, {
            top: '100%',
            opacity: 0,
            duration: 1.5,
            ease: 'power2.inOut',
        }, 9.8)
        tl.to(CosmicImpactRef.current, {
            top: '85%',
            borderRadius: '30vw 30vw 0 0',
            ease: 'power2.inOut',
            duration: 1.5,
        }, 10.0);
        tl.to(videoBgRef.current, {
            top: '0',
            borderRadius: '0',
            ease: 'power2.inOut',
            duration: 1.5,
        }, 10.3)

    } else {


        // impact cards animations
        tl.fromTo(ImpactTitleRef.current, {
            opacity: 0,
            y: 30,
            ease: 'power2.inOut',
        }, {
            opacity: 1,
            y: 0,
            ease: 'power2.inOut',
        }, 4.4);
        impactCards.forEach((Children) => {
            tl.to(Children.ref.current,
                Children.lastView
                , 5.8)
        })
        tl.to(layerOneBgRef.current, {
            rotation: -120,
            ease: 'power2.inOut',
            duration: 5.0,
        }, 5.8)
        tl.to(ImpactCardsRef.current, {
            top: 45,
            width: "45%",
            height: "45%",
            duration: 0.8,
            ease: 'power2.inOut',
        }, 5.8)
        tl.to(impactCtaRef.current, {
            opacity: 1,
            scale: 1,
            ease: 'power2.inOut',
            duration: 0.8,
        }, 6.6)
        impactCards.forEach((Children) => {
            tl.to(Children.ref.current, {
                transform: `rotate(${Children.rotate})`,
                ease: 'power2.out',
                duration: 0.8,
            }, 6.8)
        })


        //start changing the section of impact 
        tl.to(videoBgRef.current, {
            boxShadow: '0 0 50px 10px rgba(184,61,0,1)',
            ease: 'power2.inOut',
            duration: 1.5,
        }, 7.8)
        tl.to(colorOverlayRef.current, {
            opacity: '100%',
            ease: 'power2.inOut',
            duration: 1.5,
        }, 7.8)
        tl.to(ImpactCardsRef.current, {
            top: '100%',
            width: "100%",
            height: "100%",
            opacity: 0,
            duration: 1.5,
            ease: 'power2.inOut',
        }, 8.2)
        tl.to(ImpactTitleRef.current, {
            opacity: 0,
            y: -50,
            ease: 'power2.inOut',
            duration: 1,
        }, 8.2)
        tl.to(CosmicImpactRef.current, {
            top: '85%',
            borderRadius: '30vw 30vw 0 0',
            ease: 'power2.inOut',
            duration: 1.5,
        }, 9.0);
        tl.to(videoBgRef.current, {
            top: '0',
            borderRadius: '0',
            ease: 'power2.inOut',
            duration: 1.5,
        }, 9.3)
    }
}


export function explorersToBuild(
    isMobile,
    tl,
    impactBgRef,
    CosmicImpactRef,
    buildSectionRef,
    buildTitleRef,
    buildExRef,
    viableRef,
    scalableRef,
    usableRef,
    viableTitleRef,
    scalableTitleRef,
    usableTitleRef,
    viableCircleRef,
    scalableCircleRef,
    usableCircleRef,
    viableDesRef,
    scalableDesRef,
    usableDesRef,
    buildCTARef,
    containerRef
) {
    tl.to(CosmicImpactRef.current, {
        top: isMobile ? '30%' : '10%',
        height: isMobile ? '110vw' : '90vh',
        width: isMobile ? '110vw' : '90vw',
        borderRadius: isMobile ? '100vw 100vw 100vw 100vw' : '100vw 100vw 0 0',
        ease: 'power2.inOut',
        duration: 1.5,
    }, 13.5)
    tl.to(buildSectionRef.current, {
        top: '0',
        ease: 'power2.inOut',
        duration: 0.8,
    }, 13.5)
    tl.to(impactBgRef.current, {
        opacity: '100%',
        ease: 'power2.inOut',
        duration: 0.8,
    }, 13.5)



    tl.to(CosmicImpactRef.current, {
        top: '0%',
        height: '100vh',
        width: '100vw',
        borderRadius: '0vw 0vw 0vw 0vw',
        ease: 'power2.inOut',
        duration: 1.5,
    }, 16.0)
    tl.to(impactBgRef.current, {
        rotation: -180,
        ease: 'power2.inOut',
        duration: 1.5,
    }, 16.0)
    tl.to(buildTitleRef.current, {
        opacity: 0,
        y: isMobile ? -900 : -600,
        ease: 'power2.inOut',
        duration: 1.5,
    }, 16.0)
    tl.to(buildExRef.current, {
        top: '0%',
        ease: 'power2.inOut',
        duration: 1.5,
    }, 16.0)



    // move traingle
    tl.fromTo(viableRef.current, {
        left: '50%',
        top: '70%',
        ease: 'power2.inOut',
        duration: 1.5,
    }, {
        left: '30%',
        top: '30%',
        ease: 'power2.inOut',
        duration: 1.5,
    }, 18.0)
    tl.to(impactBgRef.current, {
        rotation: -150,
        scale: isMobile ? 2.8 : 1.2,
        ease: 'power2.inOut',
        duration: 1.5,
    }, 18.0)
    tl.to(viableTitleRef.current, {
        opacity: 1,
        ease: 'power2.inOut',
        duration: 0.5,
    }, 19.0)
    tl.to(viableDesRef.current, {
        opacity: 1,
        ease: 'power2.inOut',
        duration: 0.5,
    }, 19.0)
    tl.to(viableRef.current, {
        left: isMobile ? '80%' : '70%',
        top: isMobile ? '50%' : '30%',
        ease: 'power2.inOut',
        duration: 1.5,
    }, 20.5)



    tl.fromTo(usableRef.current, {
        left: '30%',
        top: '130%',
        ease: 'power2.inOut',
        duration: 1.5,
    }, {
        left: isMobile ? '60%' : '30%',
        top: '30%',
        ease: 'power2.inOut',
        duration: 1.5,
    }, 20.5)
    tl.to(impactBgRef.current, {
        rotation: -110,
        scale: isMobile ? 3.2 : 1.4,
        ease: 'power2.inOut',
        duration: 1.5,
    }, 20.5)
    tl.to(usableTitleRef.current, {
        opacity: 1,
        ease: 'power2.inOut',
        duration: 0.5,
    }, 21.5)
    tl.to(usableDesRef.current, {
        opacity: 1,
        ease: 'power2.inOut',
        duration: 0.5,
    }, 21.5)


    tl.fromTo(scalableRef.current, {
        left: '70%',
        top: '130%',
        ease: 'power2.inOut',
        duration: 1.5,
    }, {
        left: '50%',
        top: '70%',
        ease: 'power2.inOut',
        duration: 1.5,
    }, 23.0)
    tl.to(impactBgRef.current, {
        rotation: -70,
        scale: isMobile ? 3.4 : 1.6,
        ease: 'power2.inOut',
        duration: 1.5,
    }, 23.0)
    tl.to(scalableTitleRef.current, {
        opacity: 1,
        ease: 'power2.inOut',
        duration: 0.5,
    }, 24.0)
    tl.to(scalableDesRef.current, {
        opacity: 1,
        ease: 'power2.inOut',
        duration: 0.5,
    }, 24.0)



    // call to action
    tl.to(viableRef.current, {
        left: isMobile ? '50%' : '75%',
        top: isMobile ? '30%' : '35%',
        scale: isMobile ? 0.7 : 0.9,
        ease: 'power2.inOut',
        duration: 1.5,
    }, 25.5)
    tl.to(usableRef.current, {
        left: isMobile ? '40%' : '60%',
        top: isMobile ? '45%' : '50%',
        scale: isMobile ? 0.7 : 0.9,
        ease: 'power2.inOut',
        duration: 1.5,
    }, 25.5)
    tl.to(scalableRef.current, {
        left: '75%',
        top: '60%',
        scale: isMobile ? 0.7 : 0.9,
        ease: 'power2.inOut',
        duration: 1.5,
    }, 25.5)
    tl.to(impactBgRef.current, {
        rotation: -40,
        scale: isMobile ? 3.0 : 1.2,
        ease: 'power2.inOut',
        duration: 1.5,
    }, 25.5)


    // shadow and scale for circles
    tl.to(viableCircleRef.current, {
        boxShadow: '0 0 50px rgba(255, 255, 255, 0.8)',
        scale: 0.8,
        ease: 'power2.inOut',
        duration: 1.5,
    }, 25.5)
    tl.to(usableCircleRef.current, {
        boxShadow: '0 0 50px rgba(255, 255, 255, 0.8)',
        scale: 0.8,
        ease: 'power2.inOut',
        duration: 1.5,
    }, 25.5)
    tl.to(scalableCircleRef.current, {
        boxShadow: '0 0 50px rgba(255, 255, 255, 0.8)',
        scale: 0.8,
        ease: 'power2.inOut',
        duration: 1.5,
    }, 25.5)


    tl.to(buildCTARef.current, {
        opacity: 1,
        background: isMobile ? 'rgba(0, 0, 0, 0.8)' : '',
        backdropFilter: isMobile ? 'blur(4px)' : '',
        top: '50%',
        ease: 'power2.inOut',
        duration: 1.0,
    }, 26.0)


    tl.to(containerRef.current, {
        width: '100vh',
        height: '100vh',
        borderRadius: '100vw 100vw 100vw 100vw',
        ease: 'power2.inOut',
        duration: 0.5,
    }, 28.5)
    tl.to(containerRef.current, {
        top: '-200%',
        left: '200%',
        ease: 'power2.inOut',
        duration: 1.5,
    }, 28.5)
}

export function qaTransition(mobile, tl, QASectionRef, QABackgroundLeft, QABackgroundRight, QAContainerRef) {
    tl.to(QAContainerRef.current, {
        top: mobile ? '45%' : '50%',
        left: '50%',
        ease: 'power2.inOut',
        duration: 1.5,
    }, 28.5)
    tl.to(QABackgroundLeft.current, {
        left: '0%',
        ease: 'power2.inOut',
        duration: 1.5,
    }, 28.5)
    tl.to(QABackgroundRight.current, {
        left: '100%',
        ease: 'power2.inOut',
        duration: 1.5,
    }, 28.5)
}
