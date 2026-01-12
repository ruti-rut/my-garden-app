function Flower({ name, petalsColor, centerColor }) {
    const fName = name || "פרח לא ידוע";
    const pColor = petalsColor || "lavender";
    const cColor = centerColor || "green";
    const handleClick = () => {
        alert(`אני פרח מסוג ${fName}`);
    };
    const textStyle = {
        color: centerColor,
        backgroundColor: petalsColor,
        padding: '10px',
        borderRadius: '5px',
        display: 'inline-block',
        marginTop: '10px',
        fontWeight: 'bold'
    };

    const flowerContainerStyle = {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        cursor: 'pointer',
        margin: '20px',
        border: '1px solid #ddd',
        padding: '20px',
        width: '200px'
    };

    const petalStyle = {
        width: '50px',
        height: '50px',
        backgroundColor: petalsColor,
        borderRadius: '50% 50% 0 50%',
        transform: 'rotate(45deg)',
        margin: '5px'
    };

    const centerStyle = {
        width: '30px',
        height: '30px',
        backgroundColor: centerColor,
        borderRadius: '50%',
        position: 'absolute',
        top: '40px'
    };
    const cardStyle = {
        border: '2px solid #ddd',
        borderRadius: '15px',
        padding: '15px',
        textAlign: 'center',
        backgroundColor: pColor, // צבע רקע כצבע עלי הכותרת
        color: cColor,           // צבע כתב כצבע העלה המרכזי
        cursor: 'pointer',
        width: '150px'
    };
    return (
        <div style={cardStyle} onClick={handleClick}>
            <h3>{fName}</h3>
            <p>צבע עלה: {cColor}</p>
        </div>

    );

}
export default Flower;
