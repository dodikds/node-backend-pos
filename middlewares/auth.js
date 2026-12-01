// Import express
const express = require('express');

// Import jwt untuk verifikasi token JWT
const jwt = require('jsonwebtoken');

// Middleware untuk memverifikasi token
/*
const verifyToken = (req, res, next) => {
    // Mengambil token dari header 'authorization'
    const token = req.headers['authorization'];
    
    // Jika token tidak ada, kirimkan respons tidak terautentikasi
    if (!token) return res.status(401).json({ message: 'Tidak terautentikasi.' });

    // Verifikasi token
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        // Jika token tidak valid, kirimkan respons token tidak valid
        if (err) return res.status(401).json({ message: 'Token tidak valid' });
        
        // Jika token valid, simpan ID pengguna dari token ke request
        req.userId = decoded.id;
        
        // Lanjutkan ke middleware berikutnya
        next();
    });
};
*/

// Middleware untuk memverifikasi token
const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.status(401).json({ message: 'Tidak terautentikasi.' });
    }

    // Jika formatnya "Bearer <token>", ambil bagian setelah spasi; jika bukan, pakai apa adanya
    const token = authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : authHeader.trim();

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: 'Token tidak valid' });
        }

        req.userId = decoded.id;
        next();
    });
};


// Mengekspor middleware verifyToken agar dapat digunakan di tempat lain
module.exports = verifyToken;

