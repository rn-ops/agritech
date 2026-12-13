import { useEffect, useState } from "react";
import api from "../api.js";

function errorMessage(error) {
  return error.response?.data?.error?.message || "The request could not be completed.";
}

function CropList({ farm }) {
  const [crops, setCrops] = useState([]);
  const [cropName, setCropName] = useState("");
  const [error, setError] = useState("");

  async function refresh() {
    const { data } = await api.get(`/farms/${farm._id}/crops`);
    setCrops(data.data.crops);
  }

  useEffect(() => {
    refresh().catch((requestError) => setError(errorMessage(requestError)));
  }, [farm._id]);

  async function addCrop(event) {
    event.preventDefault();
    setError("");
    try {
      await api.post(`/farms/${farm._id}/crops`, { cropName });
      setCropName("");
      await refresh();
    } catch (requestError) {
      setError(errorMessage(requestError));
    }
  }

  async function updateStatus(crop, status) {
    setError("");
    try {
      await api.patch(`/crops/${crop._id}`, { status });
      await refresh();
    } catch (requestError) {
      setError(errorMessage(requestError));
    }
  }

  async function removeCrop(id) {
    setError("");
    try {
      await api.delete(`/crops/${id}`);
      await refresh();
    } catch (requestError) {
      setError(errorMessage(requestError));
    }
  }

  return (
    <div className="farm-crops mt-3">
      <div className="small fw-semibold mb-2">Crops</div>
      {crops.length === 0 && <p className="small text-secondary">No crops recorded yet.</p>}
      {crops.map((crop) => (
        <div className="crop-row" key={crop._id}>
          <span>
            {crop.cropName}
            {crop.cropType && <span className="text-secondary"> · {crop.cropType}</span>}
          </span>
          <div className="d-flex align-items-center gap-2">
            <select
              aria-label={`${crop.cropName} status`}
              className="form-select form-select-sm"
              onChange={(event) => updateStatus(crop, event.target.value)}
              value={crop.status}
            >
              <option value="planned">Planned</option>
              <option value="growing">Growing</option>
              <option value="harvested">Harvested</option>
            </select>
            <button
              aria-label={`Remove ${crop.cropName}`}
              className="btn btn-sm btn-outline-danger"
              onClick={() => removeCrop(crop._id)}
              type="button"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
      <form className="d-flex gap-2 mt-3" onSubmit={addCrop}>
        <input
          aria-label={`New crop for ${farm.farmName}`}
          className="form-control form-control-sm"
          maxLength="100"
          onChange={(event) => setCropName(event.target.value)}
          placeholder="Crop name"
          required
          value={cropName}
        />
        <button className="btn btn-sm btn-outline-success text-nowrap" type="submit">
          Add crop
        </button>
      </form>
      {error && <div className="small text-danger mt-2">{error}</div>}
    </div>
  );
}

export default function FarmsPanel() {
  const [farms, setFarms] = useState([]);
  const [values, setValues] = useState({ farmName: "", location: "", size: "", sizeUnit: "acres" });
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function refresh() {
    const { data } = await api.get("/farms");
    setFarms(data.data.farms);
  }

  useEffect(() => {
    refresh()
      .catch((requestError) => setError(errorMessage(requestError)))
      .finally(() => setLoading(false));
  }, []);

  async function createFarm(event) {
    event.preventDefault();
    setError("");
    try {
      await api.post("/farms", { ...values, size: Number(values.size) });
      setValues({ farmName: "", location: "", size: "", sizeUnit: "acres" });
      await refresh();
    } catch (requestError) {
      setError(errorMessage(requestError));
    }
  }

  async function removeFarm(id) {
    setError("");
    try {
      await api.delete(`/farms/${id}`);
      await refresh();
    } catch (requestError) {
      setError(errorMessage(requestError));
    }
  }

  function beginEdit(farm) {
    setEditingId(farm._id);
    setEditValues({
      farmName: farm.farmName,
      location: farm.location,
      size: farm.size,
      sizeUnit: farm.sizeUnit,
    });
    setError("");
  }

  async function saveFarm(event) {
    event.preventDefault();
    setError("");
    try {
      await api.patch(`/farms/${editingId}`, { ...editValues, size: Number(editValues.size) });
      setEditingId(null);
      setEditValues({});
      await refresh();
    } catch (requestError) {
      setError(errorMessage(requestError));
    }
  }

  function update(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  return (
    <section>
      <div className="row g-4">
        <div className="col-lg-5">
          <div className="panel-card p-4 h-100">
            <h2 className="h5">Add a farm</h2>
            <p className="small text-secondary">Keep your farm details together.</p>
            {error && <div className="alert alert-danger py-2">{error}</div>}
            <form className="d-grid gap-3" onSubmit={createFarm}>
              <div>
                <label className="form-label" htmlFor="farmName">Farm name</label>
                <input
                  className="form-control"
                  id="farmName"
                  maxLength="100"
                  name="farmName"
                  onChange={update}
                  required
                  value={values.farmName}
                />
              </div>
              <div>
                <label className="form-label" htmlFor="farmLocation">Location</label>
                <input
                  className="form-control"
                  id="farmLocation"
                  maxLength="200"
                  name="location"
                  onChange={update}
                  required
                  value={values.location}
                />
              </div>
              <div className="row g-2">
                <div className="col-7">
                  <label className="form-label" htmlFor="farmSize">Size</label>
                  <input
                    className="form-control"
                    id="farmSize"
                    min="0"
                    name="size"
                    onChange={update}
                    required
                    step="any"
                    type="number"
                    value={values.size}
                  />
                </div>
                <div className="col-5">
                  <label className="form-label" htmlFor="farmUnit">Unit</label>
                  <select
                    className="form-select"
                    id="farmUnit"
                    name="sizeUnit"
                    onChange={update}
                    value={values.sizeUnit}
                  >
                    <option value="acres">Acres</option>
                    <option value="hectares">Hectares</option>
                  </select>
                </div>
              </div>
              <button className="btn btn-success" type="submit">Save farm</button>
            </form>
          </div>
        </div>
        <div className="col-lg-7">
          <h2 className="h5 mb-3">Your farms</h2>
          {loading && <p className="text-secondary">Loading farms…</p>}
          {!loading && farms.length === 0 && (
            <div className="panel-card p-4 text-secondary">
              Add your first farm to start tracking crops.
            </div>
          )}
          <div className="d-grid gap-3">
            {farms.map((farm) => (
              <article className="panel-card p-4" key={farm._id}>
                <div className="d-flex justify-content-between align-items-start gap-3">
                  <div>
                    <h3 className="h5 mb-1">{farm.farmName}</h3>
                    <p className="small text-secondary mb-0">
                      {farm.location} · {farm.size} {farm.sizeUnit}
                    </p>
                  </div>
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-sm btn-outline-success"
                      onClick={() => beginEdit(farm)}
                      type="button"
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => removeFarm(farm._id)}
                      type="button"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                {editingId === farm._id && (
                  <form className="row g-2 mt-2" onSubmit={saveFarm}>
                    <div className="col-md-4">
                      <label className="visually-hidden" htmlFor={`edit-name-${farm._id}`}>Farm name</label>
                      <input
                        className="form-control form-control-sm"
                        id={`edit-name-${farm._id}`}
                        maxLength="100"
                        onChange={(event) => setEditValues((current) => ({ ...current, farmName: event.target.value }))}
                        required
                        value={editValues.farmName}
                      />
                    </div>
                    <div className="col-md-3">
                      <label className="visually-hidden" htmlFor={`edit-location-${farm._id}`}>Location</label>
                      <input
                        className="form-control form-control-sm"
                        id={`edit-location-${farm._id}`}
                        maxLength="200"
                        onChange={(event) => setEditValues((current) => ({ ...current, location: event.target.value }))}
                        required
                        value={editValues.location}
                      />
                    </div>
                    <div className="col-md-2">
                      <label className="visually-hidden" htmlFor={`edit-size-${farm._id}`}>Size</label>
                      <input
                        className="form-control form-control-sm"
                        id={`edit-size-${farm._id}`}
                        min="0"
                        onChange={(event) => setEditValues((current) => ({ ...current, size: event.target.value }))}
                        required
                        step="any"
                        type="number"
                        value={editValues.size}
                      />
                    </div>
                    <div className="col-md-3 d-flex gap-2">
                      <label className="visually-hidden" htmlFor={`edit-unit-${farm._id}`}>Size unit</label>
                      <select
                        className="form-select form-select-sm"
                        id={`edit-unit-${farm._id}`}
                        onChange={(event) => setEditValues((current) => ({ ...current, sizeUnit: event.target.value }))}
                        value={editValues.sizeUnit}
                      >
                        <option value="acres">Acres</option>
                        <option value="hectares">Hectares</option>
                      </select>
                      <button className="btn btn-sm btn-success" type="submit">Save</button>
                    </div>
                  </form>
                )}
                <CropList farm={farm} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
