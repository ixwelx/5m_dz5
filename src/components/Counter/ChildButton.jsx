import React from "react";
import { Button } from "antd";

const ChildButton = React.memo(({ onClick, label }) => {
    console.log("ререндер ChildButton:", label);

    return (
        <Button type="primary" onClick={onClick}>
            {label}
        </Button>
    );
});

export default ChildButton;


