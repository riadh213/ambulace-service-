import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contact from './Contact';

const field = {
  prenom: 'Votre prénom',
  nom: 'Votre nom',
  email: 'votre@email.com',
  telephone: '+213 XX XX XX XX',
  message: 'Décrivez votre demande…',
};

const getSelect = () => document.querySelector('select[name="sujet"]');

const fillValidForm = async () => {
  await userEvent.type(screen.getByPlaceholderText(field.prenom), 'Riadh');
  await userEvent.type(screen.getByPlaceholderText(field.nom), 'Saadi');
  await userEvent.type(screen.getByPlaceholderText(field.email), 'riadh@example.com');
  await userEvent.type(screen.getByPlaceholderText(field.message), 'Bonjour');
};

const submit = () => userEvent.click(screen.getByRole('button', { name: /Envoyer le message/ }));

describe('Contact', () => {
  it('renders the header and the empty form', () => {
    render(<Contact />);
    expect(screen.getByRole('heading', { name: 'Nous contacter' })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(field.prenom)).toHaveValue('');
    expect(screen.getByRole('button', { name: /Envoyer le message/ })).toBeInTheDocument();
  });

  it('renders every subject option', () => {
    render(<Contact />);
    expect(getSelect().querySelectorAll('option')).toHaveLength(6);
    expect(screen.getByRole('option', { name: 'Devis' })).toBeInTheDocument();
  });

  it('shows validation errors for empty required fields', async () => {
    render(<Contact />);
    await submit();

    expect(screen.getAllByText('Champ requis')).toHaveLength(3);
    expect(screen.getByText('Email invalide')).toBeInTheDocument();
    expect(screen.queryByText('Message envoyé !')).not.toBeInTheDocument();
  });

  it('marks invalid fields with the error class', async () => {
    render(<Contact />);
    await submit();
    expect(screen.getByPlaceholderText(field.prenom)).toHaveClass('error');
    expect(screen.getByPlaceholderText(field.telephone)).not.toHaveClass('error');
  });

  it('rejects an email without an @', async () => {
    render(<Contact />);
    await userEvent.type(screen.getByPlaceholderText(field.prenom), 'Riadh');
    await userEvent.type(screen.getByPlaceholderText(field.nom), 'Saadi');
    await userEvent.type(screen.getByPlaceholderText(field.email), 'not-an-email');
    await userEvent.type(screen.getByPlaceholderText(field.message), 'Bonjour');
    await submit();

    expect(screen.getByText('Email invalide')).toBeInTheDocument();
    expect(screen.queryByText('Message envoyé !')).not.toBeInTheDocument();
  });

  it('clears a field error as soon as the field is edited', async () => {
    render(<Contact />);
    await submit();
    expect(screen.getAllByText('Champ requis')).toHaveLength(3);

    await userEvent.type(screen.getByPlaceholderText(field.prenom), 'R');
    expect(screen.getAllByText('Champ requis')).toHaveLength(2);
  });

  it('updates optional fields without triggering validation', async () => {
    render(<Contact />);
    const phone = screen.getByPlaceholderText(field.telephone);
    await userEvent.type(phone, '+213 55 55 55 55');
    expect(phone).toHaveValue('+213 55 55 55 55');

    await userEvent.selectOptions(getSelect(), 'Devis');
    expect(getSelect()).toHaveValue('Devis');
  });

  it('shows the success screen when the form is valid', async () => {
    render(<Contact />);
    await fillValidForm();
    await submit();

    expect(screen.getByText('Message envoyé !')).toBeInTheDocument();
    expect(screen.queryByPlaceholderText(field.prenom)).not.toBeInTheDocument();
  });

  it('resets the form when starting a new message', async () => {
    render(<Contact />);
    await fillValidForm();
    await submit();
    await userEvent.click(screen.getByRole('button', { name: 'Nouveau message' }));

    expect(screen.getByPlaceholderText(field.prenom)).toHaveValue('');
    expect(screen.getByPlaceholderText(field.email)).toHaveValue('');
    expect(screen.getByPlaceholderText(field.message)).toHaveValue('');
  });
});
