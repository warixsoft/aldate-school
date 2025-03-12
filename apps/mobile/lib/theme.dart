import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

const navy = Color(0xFF12263A);
const chalk = Color(0xFFF3F0E7);
const mustard = Color(0xFFC89612);

ThemeData aldateTheme() {
  final base = ThemeData(
    useMaterial3: true,
    colorScheme: const ColorScheme.light(primary: navy, secondary: mustard, surface: chalk, onPrimary: Colors.white, onSurface: navy),
    scaffoldBackgroundColor: chalk,
  );
  return base.copyWith(
    textTheme: GoogleFonts.ibmPlexSansTextTheme(base.textTheme),
    appBarTheme: const AppBarTheme(backgroundColor: navy, foregroundColor: chalk, elevation: 0),
  );
}
