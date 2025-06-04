'use client'

import styles from './Checkout.module.scss'
import { TextField } from '@mui/material'
import Grid from '@mui/material/Grid2'
import { Control, UseFormRegister, FieldErrors } from "react-hook-form"
import { ClientDataFormValues } from '../../types/OrderTypes'

interface ClientDataFormProps {
  control: Control<ClientDataFormValues>
  register: UseFormRegister<ClientDataFormValues>
  errors: FieldErrors<ClientDataFormValues>
}

const ClientDataForm = ({ control, register, errors }: ClientDataFormProps) => {
  return (
    <Grid container spacing={2} size={12}>
      <Grid container size={12}>
        <Grid size={12}>
          <TextField
            label="Imię i nazwisko"
            fullWidth
            margin="normal"
            {...register('clientFullName')}
            error={!!errors.clientFullName}
            helperText={errors.clientFullName?.message}
          />
        </Grid>
      </Grid>

      <Grid container size={12}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <TextField
            label="E-mail"
            fullWidth
            margin="normal"
            {...register('clientEmail')}
            error={!!errors.clientEmail}
            helperText={errors.clientEmail?.message}
          />
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <TextField
            label="Telefon"
            fullWidth
            margin="normal"
            {...register('clientPhone')}
            error={!!errors.clientPhone}
            helperText={errors.clientPhone?.message}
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
            {...register('clientStreetAndNumber')}
            error={!!errors.clientStreetAndNumber}
            helperText={errors.clientStreetAndNumber?.message}
          />
        </Grid>
      </Grid>

      <Grid container size={12}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <TextField
            label="Kod pocztowy"
            fullWidth
            margin="normal"
            {...register('clientPostalCode')}
            error={!!errors.clientPostalCode}
            helperText={errors.clientPostalCode?.message}
            inputProps={{ maxLength: 6 }}
          />
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <TextField
            label="Miasto"
            fullWidth
            margin="normal"
            {...register('clientCity')}
            error={!!errors.clientCity}
            helperText={errors.clientCity?.message}
          />
        </Grid>
      </Grid>

      <Grid container size={12}>
        <Grid size={12}>
          <TextField
            label="Kraj"
            fullWidth
            margin="normal"
            {...register('clientCountry')}
            error={!!errors.clientCountry}
            helperText={errors.clientCountry?.message}
          />
        </Grid>
      </Grid>

      <Grid container size={12}>
        <Grid size={12}>
          <TextField
            label="Uwagi do zamówienia (opcjonalnie)"
            fullWidth
            margin="normal"
            {...register('clientComments')}
            multiline
            rows={3}
          />
        </Grid>
      </Grid>
    </Grid>
  )
}

export default ClientDataForm
