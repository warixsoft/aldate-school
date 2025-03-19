import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:aldate/theme.dart';

class AppShell extends StatelessWidget {
  const AppShell({super.key, required this.navigationShell});
  final StatefulNavigationShell navigationShell;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: navigationShell,
      bottomNavigationBar: NavigationBar(
        backgroundColor: navy,
        indicatorColor: mustard.withOpacity(0.3),
        selectedIndex: navigationShell.currentIndex,
        onDestinationSelected: navigationShell.goBranch,
        destinations: const [
          NavigationDestination(icon: Icon(Icons.campaign_outlined), label: 'Notices'),
          NavigationDestination(icon: Icon(Icons.event_busy_outlined), label: 'Absence'),
          NavigationDestination(icon: Icon(Icons.person_outline), label: 'You'),
        ],
      ),
    );
  }
}
