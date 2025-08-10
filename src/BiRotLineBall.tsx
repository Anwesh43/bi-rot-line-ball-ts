import React from "react";
import withContext from "./withContext";
import { useStyle } from "./hook";

export interface BRLBProps {
    w: number
    h: number
    scale: number
    delay: number
}

const BiRotLineBall: React.FC<BRLBProps> = (props: BRLBProps) => {
    const { parentStyle, lineParentStyle, lineStyle, circleStyle } = useStyle(props.w, props.h, props.scale)
    return (
        <div style={parentStyle()}>
            <div style={circleStyle()}></div>

            {[0, 1].map((i: number) => (
                <div style={lineParentStyle(i)}>
                    <div key={`line_${i}`} style={lineStyle()}>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default withContext(BiRotLineBall)