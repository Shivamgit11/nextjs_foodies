export default function Loading(){
    return (
        <div style={{
            textAlign: "center",
            padding: "2rem",

        }}>

            <h2>Cooking Up Something delectious...</h2>
            <div style={{
                width: '50px',
                height: '50px',
                border: '4px solid #f3f3f3',
                borderTop: '4px solid #ed8936',
                borderRadius: "50%",
                animation: "spin 1s liner infinite",
                margin: '1rem auto'

            }}>
               
            </div>
            <p>please wait while we preapre your meals details!</p>
        </div>
    )
}