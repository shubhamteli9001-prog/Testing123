function Day1test() {
    const currentyear = 2026;
    const dobyear = 2003;

    return (
        <div
            className={`p-6 rounded text-white ${currentyear-dobyear >= 18 ? "bg-green-600" : "bg-red-600"
                }`}
        >

            <h1>Hy this is shubham and i create a age calculator</h1>
            <h1>current year is: {currentyear}</h1>
            <h1>birth year is: {dobyear}</h1>
            <h1>so you are currently {currentyear-dobyear} year old</h1>


        </div>

    )
}

export default Day1test;