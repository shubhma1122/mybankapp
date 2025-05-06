import React, { useEffect, useLayoutEffect, useRef, useState, useCallback } from 'react';
import { Box, Button, styled } from '@mui/material';
import { motion } from 'framer-motion';


const WeightButton = styled(Button)(({ isActive, buttonColor, boxShadowColor, disabled }) => ({
    width: '56px',
    height: '9px',
    minWidth: 'unset',
    minHeight: 'unset',
    padding: 0,
    borderRadius: '4px',
    backgroundColor: buttonColor,
    opacity: isActive ? 1 : (disabled ? 0.1 : 0.3),
    border: isActive ? '2px solid rgba(0, 0, 0, 0.20)' : 'none',
    boxShadow: isActive
        ? `0px 0px 0px 2px ${boxShadowColor}, 0px 4px 4px 0px rgba(0, 0, 0, 0.25)`
        : 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    '&:hover': {
        backgroundColor: buttonColor,
        opacity: isActive ? 1 : (disabled ? 0.3 : 0.3),
    }
}));

const ArrowIcon = () => (
    // SVG content remains unchanged
    <svg xmlns="http://www.w3.org/2000/svg" width="19" height="20" viewBox="0 0 19 20" fill="none">
        <path d="M9.5 0L17 14H2L9.5 0Z" fill="white" fillOpacity="0.5" />
        <g filter="url(#filter0_dd_1445_6438)">
            <path d="M9.49982 3.52539L14.4225 12.0517H4.57715L9.49982 3.52539Z" fill="black" />
            <path d="M13.5566 11.5518H5.44238L9.49902 4.52539L13.5566 11.5518Z" stroke="white" />
            <path d="M13.5566 11.5518H5.44238L9.49902 4.52539L13.5566 11.5518Z" stroke="black" strokeOpacity="0.4" />
        </g>
        <defs>
            <filter id="filter0_dd_1445_6438" x="0.577148" y="3.52539" width="17.8457" height="16.5264" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1445_6438" />
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1445_6438" result="shape" />
            </filter>
        </defs>
    </svg>
);


const getValueForButton = (buttonNumber) => {
    const valueMap = {
        1: 0,
        2: 25,
        3: 50,
        4: 75,
        5: 100
    };
    return valueMap[buttonNumber] || 0;
};

const getIndexValueFromWeight = (buttonNumber) => {
  const valueMap = {
      0:1,
      25:2,
      50:3,
      75:4,
      100:5
  };
  return valueMap[buttonNumber] || 1;
};

const WeightageComponent = ({ initialWt = 0, onChange, ruleObj = { Action: 0 } }) => {
    // Initialize state as an object with activeButton and value properties
    const [buttonState, setButtonState] = useState(() => {
        // If Action is 1, force button 5 (value 100)
        if (ruleObj.Action === 1) {
            return { activeButton: 5, value: 100 };
        }
        
        return {
          activeButton: getIndexValueFromWeight(initialWt),
          value: initialWt
      };
    });

    const [arrowLeft, setArrowLeft] = useState(0);
    const containerRef = useRef(null);
    const buttonRefs = useRef(new Array(5));

    const buttonDetails = [
        { color: '#CA1930', boxShadow: 'rgba(202, 25, 48, 0.20)' },
        { color: '#CA5419', boxShadow: 'rgba(202, 84, 25, 0.20)' },
        { color: '#DEAA1C', boxShadow: 'rgba(222, 170, 28, 0.20)' },
        { color: '#34C759', boxShadow: 'rgba(52, 199, 89, 0.20)' },
        { color: '#156E2D', boxShadow: 'rgba(21, 110, 45, 0.20)' }
    ];

    // ########################################################################################### USEEFFECT
    // Effect to update state when initialWt or Action changes
    useEffect(() => {
        // If Action is 1, force button 5 (value 100)
        if (ruleObj.Action === 1 && (buttonState.activeButton!=5 || buttonState.value != 100 )) {
            setButtonState({ activeButton: 5, value: 100 });
            return;
        }
        
        // If initialWt has changed and doesn't match current state
        if (ruleObj.Action === 0 && initialWt !== buttonState.value) {
            setButtonState({
                activeButton: getIndexValueFromWeight(initialWt),
                value: initialWt
            });
        }
    }, [ruleObj.Action]);

    // Functon Only intended to updated arrow position
    const updateArrowPosition = useCallback(() => {
        const container = containerRef.current;
        // Make sure the button index is valid (1-based to 0-based)
        const buttonIndex = buttonState.activeButton - 1;
        if (buttonIndex < 0 || buttonIndex >= buttonRefs.current.length) {
            console.error("Invalid activeButton index:", buttonState.activeButton);
            return;
        }
        const button = buttonRefs.current[buttonIndex];

        if (container && button) {
            try {
                const containerRect = container.getBoundingClientRect();
                const buttonRect = button.getBoundingClientRect();
                const buttonCenter = buttonRect.left - containerRect.left + buttonRect.width / 2;
                const arrowWidth = 19;
                const left = buttonCenter - arrowWidth / 2;

                setArrowLeft(prevLeft => {
                    if (Math.abs(prevLeft - left) > 0.1) {
                        return left;
                    }
                    return prevLeft;
                });
            } catch (error) {
                console.error("Error calculating button bounds:", error);
            }
        }
    }, [buttonState.activeButton]);
    // Use useLayoutEffect for DOM measurements :==>  Functon Only intended to updated arrow position
    useLayoutEffect(() => {
        updateArrowPosition();
        window.addEventListener('resize', updateArrowPosition);
        return () => window.removeEventListener('resize', updateArrowPosition);
    }, [updateArrowPosition]);
// &&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&>>>>>>>>>>>
    const handleButtonClick = (index) => {
      console.log(`BUTTON CLICKED`,index);
        // If Action is 1, buttons are disabled
        if (ruleObj.Action === 1) {
            return;
        }    
        
        // Update both activeButton and value
        const newState = {
            activeButton: index,
            value: getValueForButton(index)
        };
        
        setButtonState(newState);

        let RuleDataLC=JSON.parse(localStorage.getItem("RuleData"));

        RuleDataLC=RuleDataLC.map((elem)=>
        {
          if(elem.id===ruleObj.id)
          {
            // return {...ruleObj , weightage:getValueForButton(index)};
            return {...ruleObj , weightage:getValueForButton(buttonNumber)};
          }
        })
        localStorage.setItem("RuleData",JSON.stringify(RuleDataLC));

        
        // Call onChange with the new state object
        if (onChange) {
            onChange(newState);
        }
    };
// &&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&>>>>>>>>>>>
    return (
        <Box sx={{ position: 'relative', paddingBottom: '0px', width: 'fit-content', marginInline: 'auto' }}>
            <Box
                ref={containerRef}
                sx={{
                    display: 'flex',
                    position: 'relative',
                    justifyContent: 'center',
                    gap: '8px',
                    padding: '2px'
                }}
            >
                {buttonDetails.map((button, index) => {
                    // 1 , 2 , 3 , 4 , 5
                    const buttonNumber = index + 1;
                    const isActive = buttonState.activeButton === buttonNumber;
                    const isDisabled = ruleObj.Action === 1;

                    return (
                        <WeightButton
                            ref={(el) => (buttonRefs.current[index] = el)}
                            key={buttonNumber}
                            disableRipple
                            onClick={() => handleButtonClick(buttonNumber)}
                            aria-label={`Weight level ${buttonNumber}`}
                            isActive={isActive}
                            buttonColor={button.color}
                            boxShadowColor={button.boxShadow}
                            disabled={isDisabled}
                        />
                    );
                })}

                {/* Animated Arrow */}
                <motion.div
                    style={{
                        position: 'absolute',
                        bottom: '-20px',
                        height: '20px',
                        width: '19px',
                        left: 0,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        pointerEvents: 'none',
                        willChange: 'left',
                    }}
                    initial={false}
                    animate={{ left: arrowLeft }}
                    transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30
                    }}
                >
                    <ArrowIcon />
                </motion.div>
            </Box>
        </Box>
    );
};

export default WeightageComponent;
