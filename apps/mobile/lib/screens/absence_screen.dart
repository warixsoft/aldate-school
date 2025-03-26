import 'package:flutter/material.dart';
import 'package:aldate/config.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

class AbsenceScreen extends StatefulWidget {
  const AbsenceScreen({super.key});
  @override
  State<AbsenceScreen> createState() => _AbsenceScreenState();
}

class _AbsenceScreenState extends State<AbsenceScreen> {
  final child = TextEditingController();
  final reason = TextEditingController();
  String? message;

  @override
  void dispose() {
    child.dispose();
    reason.dispose();
    super.dispose();
  }

  Future<void> submit() async {
    if (!supabaseConfigured) return;
    try {
      await Supabase.instance.client.rpc('report_absence', params: {
        'child': child.text.trim(),
        'day': DateTime.now().toIso8601String().split('T').first,
        'reason': reason.text.trim(),
      });
      setState(() => message = 'Sent to the office');
    } catch (e) {
      setState(() => message = e.toString());
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Absence')),
      body: ListView(
        padding: const EdgeInsets.all(24),
        children: [
          TextField(controller: child, decoration: const InputDecoration(labelText: 'Child')),
          TextField(controller: reason, decoration: const InputDecoration(labelText: 'Reason')),
          const SizedBox(height: 16),
          FilledButton(onPressed: submit, child: const Text('Send to office')),
          if (message != null) Padding(padding: const EdgeInsets.only(top: 12), child: Text(message!)),
        ],
      ),
    );
  }
}
