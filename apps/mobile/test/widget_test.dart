import 'package:flutter_test/flutter_test.dart';
import 'package:aldate/money.dart';

void main() {
  test('formatCents', () {
    expect(formatCents(6500), contains('65'));
  });
}
