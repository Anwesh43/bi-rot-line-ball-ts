import React from "react";
import { useAnimatedScale, useDimension } from "./hook";

const withContext = (MainFC: React.FC<any>): React.FC<any> => {
    return (mainProps: any) => {
        const { scale, start: onClick } = useAnimatedScale()
        const { w, h } = useDimension()
        const props = {
            ...mainProps,
            scale,
            onClick,
            w,
            h
        }
        return (
            <MainFC {...props}>
            </MainFC>
        )
    }
}

export default withContext