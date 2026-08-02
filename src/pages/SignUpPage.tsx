import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SignUpPage: React.FC = () => {
  const navigate = useNavigate();

  // Fungsi untuk mensimulasikan proses pendaftaran
  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    // Setelah mendaftar, langsung arahkan pengguna ke Dashboard (Learning Page)
    navigate('/learning');
  };

  