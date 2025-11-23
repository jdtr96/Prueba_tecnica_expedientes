import { Modal, Form, Button } from "react-bootstrap";
import { useState } from "react";
import api from "../../api/apiClient";

export default function ModalRechazoExpediente({ show, onHide, expediente, onSuccess }) {
  const [justificacion, setJustificacion] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.patch(`/expedientes/${expediente.id}`, {
        estado_id: 5,
        justificacion: justificacion
      });

      onHide();
      onSuccess();
      setJustificacion("");

      alert("Expediente rechazado correctamente.");
      
    } catch (err) {
      console.error(err);
      alert("Error al rechazar expediente.");
    }
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Rechazar Expediente</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form onSubmit={handleSubmit}>

          <Form.Group className="mb-3">
            <Form.Label>Justificación</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              value={justificacion}
              onChange={(e) => setJustificacion(e.target.value)}
              required
            />
          </Form.Group>

          <div className="d-flex justify-content-end gap-2">
            <Button variant="secondary" onClick={onHide}>
              Cancelar
            </Button>

            <Button variant="danger" type="submit">
              Rechazar
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
