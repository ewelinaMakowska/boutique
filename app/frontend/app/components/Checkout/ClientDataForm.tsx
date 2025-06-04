'use client'

import styles from './Checkout.module.scss'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { TextField } from '@mui/material'
import Grid from '@mui/material/Grid2'

interface ClientDataFormProps {}

const ClientDataForm = ({}: ClientDataFormProps) => {
  const schema = yup.object({
    fullName: yup.string().required('Podaj imię i nazwisko'),
    email: yup.string().email('Niepoprawny e-mail').required('Podaj e-mail'),
    phone: yup
      .string()
      .required('Podaj numer telefonu')
      .matches(/^[0-9]{9}$/, 'Podaj 9-cyfrowy numer telefonu bez spacji'),
    street: yup.string().required('Podaj ulicę i numer domu/mieszkania'),
    postalCode: yup
      .string()
      .required('Podaj kod pocztowy')
      .matches(/^\d{2}-\d{3}$/, 'Format kodu: 12-345'),
    city: yup.string().required('Podaj miasto'),
    country: yup.string().required('Podaj kraj'),
    comments: yup.string(),
  })

  const {
    register,
    formState: { errors },
    watch,
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
  })

  return (
    <Grid container spacing={2} size={12}>
      <Grid container size={12}>
        <Grid size={12}>
          <TextField
            label="Imię i nazwisko"
            fullWidth
            margin="normal"
            {...register('fullName')}
            error={!!errors.fullName}
            helperText={errors.fullName?.message}
          />
        </Grid>
      </Grid>

      <Grid container size={12}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <TextField
            label="E-mail"
            fullWidth
            margin="normal"
            {...register('email')}
            error={!!errors.email}
            helperText={errors.email?.message}
          />
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <TextField
            label="Telefon"
            fullWidth
            margin="normal"
            {...register('phone')}
            error={!!errors.phone}
            helperText={errors.phone?.message}
            inputProps={{ maxLength: 9 }}
          />
        </Grid>
      </Grid>

      <Grid container size={12}>
        <Grid size={12}>
          <TextField
            label="Ulica i numer domu/mieszkania"
            fullWidth
            margin="normal"
            {...register('street')}
            error={!!errors.street}
            helperText={errors.street?.message}
          />
        </Grid>
      </Grid>

      <Grid container size={12}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <TextField
            label="Kod pocztowy"
            fullWidth
            margin="normal"
            {...register('postalCode')}
            error={!!errors.postalCode}
            helperText={errors.postalCode?.message}
            inputProps={{ maxLength: 6 }}
          />
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <TextField
            label="Miasto"
            fullWidth
            margin="normal"
            {...register('city')}
            error={!!errors.city}
            helperText={errors.city?.message}
          />
        </Grid>
      </Grid>

      <Grid container size={12}>
        <Grid size={12}>
          <TextField
            label="Kraj"
            fullWidth
            margin="normal"
            {...register('country')}
            error={!!errors.country}
            helperText={errors.country?.message}
          />
        </Grid>
      </Grid>

      <Grid container size={12}>
        <Grid size={12}>
          <TextField
            label="Uwagi do zamówienia (opcjonalnie)"
            fullWidth
            margin="normal"
            {...register('comments')}
            multiline
            rows={3}
          />
        </Grid>
      </Grid>
    </Grid>
  )
}

export default ClientDataForm
