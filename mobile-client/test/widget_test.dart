import 'package:flutter_test/flutter_test.dart';
import 'package:mobile_client/app.dart';

void main() {
  testWidgets('App should build without errors', (WidgetTester tester) async {
    await tester.pumpWidget(const EkiToiletApp());
    await tester.pumpAndSettle();

    // Verify that the app builds successfully
    expect(find.text('駅トイレ'), findsOneWidget);
  });
}
