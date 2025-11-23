import { Modal, Table } from "react-bootstrap";

export default function ModalIndicios({ show, onHide, expediente, indicios }) {
  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>
          Indicios del expediente {expediente?.numero_expediente}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {indicios.length === 0 ? (
          <p>No hay indicios registrados.</p>
        ) : (
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Descripción</th>
                <th>Color</th>
                <th>Tamaño</th>
                <th>Peso</th>
                <th>Ubicación</th>
                <th>Usuario</th>
                <th>Fecha Registro</th>
              </tr>
            </thead>
            <tbody>
              {indicios.map((i) => (
                <tr key={i.id}>
                  <td>{i.descripcion}</td>
                  <td>{i.color}</td>
                  <td>{i.tamaño}</td>
                  <td>{i.peso}</td>
                  <td>{i.ubicacion}</td>
                  <td>{i.usuario_registro}</td>
                  <td>{new Date(i.fecha_registro).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Modal.Body>
    </Modal>
  );
}
