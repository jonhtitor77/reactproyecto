function TarjetaContacto({ nombre, email, puesto, celular, foto }) {
    return (
        <div style={{ border: '1px solid #ccc', padding: '16px', borderRadius: '8px',objectFit: 'cover', backgroundColor: "orangered"  }}>
            <h3>{nombre}</h3>
            <p>{email}</p>
            <p>{puesto}</p>
            <p>{celular}</p>
            <img src={foto} alt={nombre} style={{ width: '100px', height: '100px', borderRadius: '50%' }} />
        </div>
    );
}

export default TarjetaContacto;