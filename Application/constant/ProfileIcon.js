import * as React from "react"
import Svg, { Path, Circle } from "react-native-svg"
const SvgComponent = (props) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={100}           // <-- changed from 24
        height={100}          // <-- changed from 24
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={0.5}
        {...props}
    >
        <Circle cx={12} cy={8} r={5} />
        <Path d="M20 21a8 8 0 0 0-16 0" />
    </Svg>

)
export default SvgComponent
