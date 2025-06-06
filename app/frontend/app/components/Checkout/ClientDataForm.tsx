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
            margin="dense"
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
            margin="dense"
            {...register('clientEmail')}
            error={!!errors.clientEmail}
            helperText={errors.clientEmail?.message}
          />
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <TextField
            label="Telefon"
            fullWidth
            margin="dense"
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
            margin="dense"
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
            margin="dense"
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
            margin="dense"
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
            margin="dense"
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
            margin="dense"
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
