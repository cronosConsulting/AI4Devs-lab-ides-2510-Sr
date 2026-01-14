import React, { useRef, useState } from 'react';
import { CandidateFormData, Education, WorkExperience } from '../types/candidate';
import { createCandidate } from '../services/candidateService';

type ErrorState = Partial<Record<string, string>>;

const emptyEducation: Education = { institution: '', degree: '', startDate: '', endDate: '' };
const emptyWork: WorkExperience = { company: '', role: '', startDate: '', endDate: '' };

const allowedFileTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
const maxFileSize = 5 * 1024 * 1024;

const AddCandidateForm: React.FC = () => {
  const [formData, setFormData] = useState<CandidateFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    education: [{ ...emptyEducation }],
    workExperience: [{ ...emptyWork }],
    cv: null,
  });
  const [errors, setErrors] = useState<ErrorState>({});
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const validateEmail = (email: string) => /\S+@\S+\.\S+/.test(email);

  const validateField = (name: string, value: string | File | null): string => {
    switch (name) {
      case 'firstName':
      case 'lastName':
        return value && typeof value === 'string' && value.trim() ? '' : 'Campo requerido';
      case 'email':
        return value && typeof value === 'string' && validateEmail(value) ? '' : 'Email no válido';
      case 'cv':
        if (!value) return '';
        if (value instanceof File) {
          if (!allowedFileTypes.includes(value.type)) return 'Solo PDF o DOCX';
          if (value.size > maxFileSize) return 'Máximo 5MB';
        }
        return '';
      default:
        return '';
    }
  };

  const setFieldError = (name: string, value: string | File | null) => {
    const message = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: message }));
    return message;
  };

  const handleBasicChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldError(name, value);
  };

  const handleEducationChange = (
    index: number,
    field: keyof Education,
    value: string
  ) => {
    const updated = [...formData.education];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, education: updated }));
  };

  const handleWorkChange = (
    index: number,
    field: keyof WorkExperience,
    value: string
  ) => {
    const updated = [...formData.workExperience];
    updated[index] = { ...updated[index], [field]: value };
    setFormData((prev) => ({ ...prev, workExperience: updated }));
  };

  const handleAddEducation = () => {
    setFormData((prev) => ({ ...prev, education: [...prev.education, { ...emptyEducation }] }));
  };

  const handleAddWork = () => {
    setFormData((prev) => ({ ...prev, workExperience: [...prev.workExperience, { ...emptyWork }] }));
  };

  const handleRemoveEducation = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  };

  const handleRemoveWork = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      workExperience: prev.workExperience.filter((_, i) => i !== index),
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setFormData((prev) => ({ ...prev, cv: file }));
    setFieldError('cv', file);
  };

  const validateAll = () => {
    const fieldsToCheck: Array<keyof CandidateFormData | 'cv'> = ['firstName', 'lastName', 'email', 'cv'];
    let hasError = false;
    fieldsToCheck.forEach((field) => {
      const value = field === 'cv' ? formData.cv ?? null : (formData[field] as string | File | null);
      const message = setFieldError(field as string, value);
      if (message) hasError = true;
    });
    return !hasError;
  };

  const resetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      education: [{ ...emptyEducation }],
      workExperience: [{ ...emptyWork }],
      cv: null,
    });
    setErrors({});
    setSuccessMessage('');
    setErrorMessage('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');

    if (!validateAll()) return;

    setLoading(true);
    try {
      await createCandidate(formData);
      setSuccessMessage('Candidato creado exitosamente.');
      resetForm();
    } catch (err: any) {
      setErrorMessage(err?.message || 'No se pudo crear el candidato.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Añadir Candidato</h2>
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Nombre *
            <input name="firstName" value={formData.firstName} onChange={handleBasicChange} />
            {errors.firstName && <span className="error">{errors.firstName}</span>}
          </label>
          <label>
            Apellidos *
            <input name="lastName" value={formData.lastName} onChange={handleBasicChange} />
            {errors.lastName && <span className="error">{errors.lastName}</span>}
          </label>
          <label>
            Email *
            <input name="email" type="email" value={formData.email} onChange={handleBasicChange} />
            {errors.email && <span className="error">{errors.email}</span>}
          </label>
          <label>
            Teléfono
            <input name="phone" value={formData.phone || ''} onChange={handleBasicChange} />
          </label>
          <label className="full-width">
            Dirección
            <input name="address" value={formData.address || ''} onChange={handleBasicChange} />
          </label>
        </div>

        <div className="section">
          <div className="section-header">
            <h3>Educación</h3>
            <button type="button" className="ghost" onClick={handleAddEducation}>
              + Añadir educación
            </button>
          </div>
          {formData.education.map((edu, idx) => (
            <div className="section-grid" key={`edu-${idx}`}>
              <label>
                Institución
                <input
                  value={edu.institution}
                  onChange={(e) => handleEducationChange(idx, 'institution', e.target.value)}
                />
              </label>
              <label>
                Título
                <input
                  value={edu.degree}
                  onChange={(e) => handleEducationChange(idx, 'degree', e.target.value)}
                />
              </label>
              <label>
                Inicio
                <input
                  type="date"
                  value={edu.startDate || ''}
                  onChange={(e) => handleEducationChange(idx, 'startDate', e.target.value)}
                />
              </label>
              <label>
                Fin
                <input
                  type="date"
                  value={edu.endDate || ''}
                  onChange={(e) => handleEducationChange(idx, 'endDate', e.target.value)}
                />
              </label>
              {formData.education.length > 1 && (
                <button
                  type="button"
                  className="link danger"
                  onClick={() => handleRemoveEducation(idx)}
                >
                  Eliminar
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="section">
          <div className="section-header">
            <h3>Experiencia Laboral</h3>
            <button type="button" className="ghost" onClick={handleAddWork}>
              + Añadir experiencia
            </button>
          </div>
          {formData.workExperience.map((work, idx) => (
            <div className="section-grid" key={`work-${idx}`}>
              <label>
                Empresa
                <input
                  value={work.company}
                  onChange={(e) => handleWorkChange(idx, 'company', e.target.value)}
                />
              </label>
              <label>
                Cargo
                <input
                  value={work.role}
                  onChange={(e) => handleWorkChange(idx, 'role', e.target.value)}
                />
              </label>
              <label>
                Inicio
                <input
                  type="date"
                  value={work.startDate || ''}
                  onChange={(e) => handleWorkChange(idx, 'startDate', e.target.value)}
                />
              </label>
              <label>
                Fin
                <input
                  type="date"
                  value={work.endDate || ''}
                  onChange={(e) => handleWorkChange(idx, 'endDate', e.target.value)}
                />
              </label>
              {formData.workExperience.length > 1 && (
                <button
                  type="button"
                  className="link danger"
                  onClick={() => handleRemoveWork(idx)}
                >
                  Eliminar
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="section">
          <h3>CV</h3>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
          />
          {errors.cv && <span className="error">{errors.cv}</span>}
        </div>

        {successMessage && <div className="alert success">{successMessage}</div>}
        {errorMessage && <div className="alert error">{errorMessage}</div>}

        <button type="submit" className="primary" disabled={loading}>
          {loading ? 'Guardando...' : 'Crear candidato'}
        </button>
      </form>
    </div>
  );
};

export default AddCandidateForm;
