import React, { useState } from "react";
import ReactFlipCard from 'reactjs-flip-card'


// export default function NewDesign({ list }) {
export default function NewDesign({ list }) {
    const styles = {
        card: {background: 'blue', color: 'white', borderRadius: 20,},
    }
    
    return (
        <ReactFlipCard
            frontStyle={styles.card}
            backStyle={styles.card}
            frontComponent={<div>Hover me!</div>}
            backComponent={<div>Back!</div>}
        />
    );
}
