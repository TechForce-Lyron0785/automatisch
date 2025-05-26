const formSerializer = (form) => {
  const formData = {
    id: form.id,
    name: form.name,
    fields: form.fields,
  };

  return formData;
};

export default formSerializer;
